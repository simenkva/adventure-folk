/* Bundle the page, its styles and its scripts into one offline HTML file. */
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const root = new URL('../', import.meta.url);
const out = new URL('dist/AdventureFolk-2D.html', root);

async function bundle(entry) {
  const result = await build({
    entryPoints: [entry], absWorkingDir: fileURLToPath(root), bundle: true, write: false,
    format: 'iife', charset: 'utf8', legalComments: 'none', target: 'es2022',
  });
  return result.outputFiles[0].text;
}

// A function replacement keeps "$" in the bundled code literal.
function swap(html, tag, content) {
  if (!html.includes(tag)) throw Error('index.html no longer contains ' + tag);
  return html.replace(tag, () => content);
}

let html = await readFile(new URL('index.html', root), 'utf8');
html = swap(html, '<link rel="stylesheet" href="styles/workshop.css">', `<style>\n${await bundle('styles/workshop.css')}</style>`);
html = swap(html, '<script type="module" src="src/workshop/main.js"></script>',
  `<script>\n${(await bundle('src/workshop/main.js')).replaceAll('</script', '<\\/script')}</script>`);
await mkdir(new URL('./', out), {recursive: true});
await writeFile(out, html);
console.log(`dist/AdventureFolk-2D.html  ${(html.length / 1024).toFixed(0)} kB`);
