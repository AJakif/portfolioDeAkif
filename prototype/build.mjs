// Run `node prototype/build.mjs` from the portfolio root.
import { build } from 'esbuild';
import { writeFile, readFile } from 'node:fs/promises';

const { outputFiles } = await build({
  entryPoints: ['prototype/blog.jsx'], bundle: true, write: false,
  loader: { '.jpg': 'dataurl', '.webp': 'dataurl' },
  outfile: 'blog.js', minify: true, jsx: 'automatic',
});
const asset = ext => outputFiles.find(file => file.path.endsWith(ext)).text;
const fonts = (await readFile('index.html', 'utf8')).match(/https:\/\/fonts.googleapis.com\/css2[^"]+/)[0];
await writeFile('prototype/blog.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Blog prototype | Akif</title>
<link rel="stylesheet" href="${fonts}">
<style>${asset('.css')}</style></head>
<body><div id="root"></div><script>${asset('.js')}</script></body></html>`);
