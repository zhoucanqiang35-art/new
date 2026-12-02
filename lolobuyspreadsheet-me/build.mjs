import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

const storefrontVersion = createHash('sha256')
  .update(await readFile('assets/storefront.css'))
  .update(await readFile('assets/storefront.mjs')).digest('hex').slice(0, 12);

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
  build({ entryPoints: ['worker.js'], bundle: true, platform: 'browser', format: 'esm', outfile: 'dist/_worker.js',
    define: { __STOREFRONT_VERSION__: JSON.stringify(storefrontVersion) }, }),
]);
