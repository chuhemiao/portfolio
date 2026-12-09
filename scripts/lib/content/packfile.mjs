import fs from 'node:fs/promises';
import { openSync, readSync, closeSync } from 'node:fs';
import zlib from 'node:zlib';

export const PACK_VERSION = 1;
export const BLOCK_SIZE = 16;

function encodePayload(record) {
  return Buffer.from(JSON.stringify({ html: record.html, toc: record.toc }), 'utf8');
}

function packNewGroup(records) {
  const payloads = records.map((item) => encodePayload(item.compiled));
  const raw = Buffer.concat(payloads);
  const compressed = zlib.zstdCompressSync(raw);
  const offsets = [];
  let cursor = 0;
  for (let i = 0; i < records.length; i += 1) {
    const len = payloads[i].length;
    offsets.push({
      artifact: records[i].artifact,
      itemOffset: cursor,
      itemLen: len,
      wordCount: records[i].compiled.wordCount,
      hasMermaid: records[i].compiled.hasMermaid
    });
    cursor += len;
  }
  return { compressed, offsets };
}

export async function readPackIndex(indexPath) {
  try {
    const parsed = JSON.parse(await fs.readFile(indexPath, 'utf8'));
    if (parsed && parsed.version === PACK_VERSION && Array.isArray(parsed.blocks) && parsed.entries) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export async function buildPackfile({
  entries,
  compiledMap,
  prevPackPath,
  prevIndex,
  outPackPath,
  outIndexPath,
  forceCompact = false
}) {
  const activeArtifacts = new Set(entries.map((entry) => entry.artifact));
  const entryByArtifact = new Map(entries.map((entry) => [entry.artifact, entry]));

  let canIncremental = Boolean(!forceCompact && prevIndex && prevPackPath);
  let prevFd = null;
  if (canIncremental) {
    try {
      prevFd = openSync(prevPackPath, 'r');
    } catch {
      canIncremental = false;
    }
  }

  try {
    const keptByBlock = new Map();
    const toPack = [];

    if (canIncremental) {
      for (const entry of entries) {
        const freshlyCompiled = compiledMap.get(entry.artifact);
        if (freshlyCompiled) {
          toPack.push({ entry, artifact: entry.artifact, compiled: freshlyCompiled });
          continue;
        }
        const prevMeta = prevIndex.entries[entry.artifact];
        if (!prevMeta) {
          throw new Error(`Missing compiled payload for artifact "${entry.artifact}"`);
        }
        const blockIdx = prevMeta[0];
        let list = keptByBlock.get(blockIdx);
        if (!list) {
          list = [];
          keptByBlock.set(blockIdx, list);
        }
        list.push([entry.artifact, prevMeta]);
      }

      const prevTotal = Object.keys(prevIndex.entries).length;
      const deadCount = prevTotal - (entries.length - toPack.length);
      const deadRatio = prevTotal > 0 ? deadCount / prevTotal : 0;

      // Compact when >20% of slots are dead or when blocks fragment badly
      if (deadRatio > 0.2 || keptByBlock.size > Math.ceil(entries.length / BLOCK_SIZE) + 48) {
        const expanded = [];
        for (const [blockIdx, blockItems] of keptByBlock) {
          const [bOffset, bLen] = prevIndex.blocks[blockIdx];
          const comp = Buffer.allocUnsafe(bLen);
          readSync(prevFd, comp, 0, bLen, bOffset);
          const raw = zlib.zstdDecompressSync(comp);
          for (const [artifact, meta] of blockItems) {
            const payload = JSON.parse(raw.subarray(meta[1], meta[1] + meta[2]).toString('utf8'));
            expanded.push({
              entry: entryByArtifact.get(artifact),
              artifact,
              compiled: {
                html: payload.html,
                toc: payload.toc,
                wordCount: meta[3],
                hasMermaid: Boolean(meta[4])
              }
            });
          }
        }
        keptByBlock.clear();
        toPack.push(...expanded);
      }
    } else {
      for (const entry of entries) {
        const compiled = compiledMap.get(entry.artifact);
        if (!compiled) {
          throw new Error(`Missing compiled payload for artifact "${entry.artifact}"`);
        }
        toPack.push({ entry, artifact: entry.artifact, compiled });
      }
    }

    // Sort newly packed items by (category, slug) so template-similar research reports share Zstd blocks
    toPack.sort((a, b) => {
      const ca = a.entry.meta?.category ?? '';
      const cb = b.entry.meta?.category ?? '';
      if (ca !== cb) return ca < cb ? -1 : 1;
      return a.entry.slug < b.entry.slug ? -1 : a.entry.slug > b.entry.slug ? 1 : 0;
    });

    const outBlocks = [];
    const outEntries = {};
    const chunks = [];
    let fileCursor = 0;

    // 1. Copy unchanged compressed blocks verbatim (zero decompression/recompression!)
    const sortedBlockIds = [...keptByBlock.keys()].sort((a, b) => a - b);

    if (
      canIncremental &&
      toPack.length === 0 &&
      sortedBlockIds.length === prevIndex.blocks.length &&
      Object.keys(prevIndex.entries).length === entries.length &&
      prevPackPath === outPackPath
    ) {
      const totalBytes = prevIndex.blocks.reduce((sum, [, len]) => sum + len, 0);
      return {
        index: prevIndex,
        packBytes: totalBytes,
        totalBlocks: prevIndex.blocks.length,
        reusedBlocks: prevIndex.blocks.length,
        compressedBlocks: 0
      };
    }
    for (const oldBlockIdx of sortedBlockIds) {
      const [oldOffset, oldLen] = prevIndex.blocks[oldBlockIdx];
      const buf = Buffer.allocUnsafe(oldLen);
      readSync(prevFd, buf, 0, oldLen, oldOffset);
      const newBlockIdx = outBlocks.length;
      outBlocks.push([fileCursor, oldLen]);
      chunks.push(buf);
      fileCursor += oldLen;

      for (const [artifact, meta] of keptByBlock.get(oldBlockIdx)) {
        if (!activeArtifacts.has(artifact)) continue;
        outEntries[artifact] = [newBlockIdx, meta[1], meta[2], meta[3], meta[4]];
      }
    }

    // 2. Compress new/dirty blocks in groups of BLOCK_SIZE
    let compressedBlocks = 0;
    for (let i = 0; i < toPack.length; i += BLOCK_SIZE) {
      const group = toPack.slice(i, i + BLOCK_SIZE);
      const { compressed, offsets } = packNewGroup(group);
      const newBlockIdx = outBlocks.length;
      outBlocks.push([fileCursor, compressed.length]);
      chunks.push(compressed);
      fileCursor += compressed.length;
      compressedBlocks += 1;

      for (const item of offsets) {
        outEntries[item.artifact] = [
          newBlockIdx,
          item.itemOffset,
          item.itemLen,
          item.wordCount,
          item.hasMermaid ? 1 : 0
        ];
      }
    }

    const tmpPackPath = `${outPackPath}.tmp`;
    await fs.writeFile(tmpPackPath, Buffer.concat(chunks));
    await fs.rename(tmpPackPath, outPackPath);

    const nextIndex = {
      version: PACK_VERSION,
      blockSize: BLOCK_SIZE,
      blocks: outBlocks,
      entries: outEntries
    };
    const tmpIndexPath = `${outIndexPath}.tmp`;
    await fs.writeFile(tmpIndexPath, JSON.stringify(nextIndex), 'utf8');
    await fs.rename(tmpIndexPath, outIndexPath);

    return {
      index: nextIndex,
      packBytes: fileCursor,
      totalBlocks: outBlocks.length,
      reusedBlocks: sortedBlockIds.length,
      compressedBlocks
    };
  } finally {
    if (prevFd !== null) closeSync(prevFd);
  }
}
