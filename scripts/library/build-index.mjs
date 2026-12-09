import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readCatalog, LibraryValidationError } from './contract.mjs';
import { buildSnapshot, generatorVersion, snapshotInputHash } from './snapshot.mjs';
import { loadReferenceContext } from './validate.mjs';
import { directoryPath, withDirectoryLock } from './files.mjs';

async function readReusableManifest(outputDir, inputHash, codeVersion, nowIso) {
  try {
    const manifest = JSON.parse(await fs.readFile(path.join(outputDir, 'manifest.json'), 'utf8'));
    if (manifest.input_hash !== inputHash || manifest.code_version !== codeVersion) return null;
    const now = Date.parse(nowIso);
    if (Date.parse(manifest.as_of) > now) return null;
    if (manifest.valid_until && now >= Date.parse(manifest.valid_until)) return null;
    const snapDir = path.join(outputDir, 'snapshots', manifest.snapshot_id);
    await fs.access(path.join(snapDir, 'items.json'));
    await fs.access(path.join(snapDir, 'rankings.json'));
    return manifest;
  } catch {
    return null;
  }
}

export async function main(args = process.argv.slice(2)) {
  const options = {
    input: path.resolve('data/library'),
    output: path.resolve('public/data/library/v1'),
    asOf: new Date().toISOString(),
    explicitAsOf: false,
    force: false
  };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--force') {
      options.force = true;
      continue;
    }
    const name = { '--dir': 'input', '--out': 'output', '--as-of': 'asOf' }[args[i]];
    if (!name || !args[i + 1]) throw new LibraryValidationError('INVALID_ARGUMENT', 'Usage: library:build [--dir catalog] [--out generated-directory] [--as-of UTC] [--force]');
    if (name === 'asOf') options.explicitAsOf = true;
    options[name] = args[++i];
  }
  const input = await directoryPath(options.input);
  return withDirectoryLock(input, async () => {
    const catalog = await readCatalog(input);
    const context = await loadReferenceContext(process.cwd(), catalog);
    if (!options.explicitAsOf && !options.force) {
      const [inputHash, codeVersion] = await Promise.all([
        Promise.resolve(snapshotInputHash(catalog, context)),
        generatorVersion()
      ]);
      const reused = await readReusableManifest(options.output, inputHash, codeVersion, options.asOf);
      if (reused) {
        process.stdout.write(JSON.stringify({ manifest: reused, cached: true }, null, 2) + '\n');
        return 0;
      }
    }
    const result = await buildSnapshot({ catalog, context, directory: options.output, asOf: options.asOf });
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
    return 0;
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main().then(code => { process.exitCode = code; }).catch(error => { process.stderr.write(`${error.code ?? 'LIBRARY_BUILD_FAILED'}: ${error.message}\n`); process.exitCode = 1; });
