import { parentPort } from 'node:worker_threads';

import { compilePostFile } from './markdown.mjs';

if (!parentPort) {
  throw new Error('compile-worker must be run as a worker thread');
}

parentPort.on('message', async (job) => {
  if (job.type === 'shutdown') {
    parentPort.close();
    return;
  }

  try {
    const { html, toc, wordCount, hasMermaid } = await compilePostFile(job.filePath);
    parentPort.postMessage({
      ok: true,
      id: job.id,
      data: { html, toc, wordCount, hasMermaid }
    });
  } catch (error) {
    parentPort.postMessage({ ok: false, id: job.id, error: String(error?.stack || error) });
  }
});
