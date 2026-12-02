import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

await rm('dist', { recursive: true, force: true });
await mkdir('dist');
await Promise.all([
  cp('index.html', 'dist/index.html'),
  cp('favicon.png', 'dist/favicon.png'),
  cp('assets', 'dist/assets', { recursive: true }),
  cp('data', 'dist/data', { recursive: true }),
  writeFile('dist/_routes.json', JSON.stringify({
    version: 1, include: ['/*'], exclude: ['/assets/*', '/data/*', '/favicon.png'],
  })),
  build({ entryPoints: ['worker.js'], bundle: true, platform: 'browser', format: 'esm', outfile: 'dist/_worker.js' }),
]);
