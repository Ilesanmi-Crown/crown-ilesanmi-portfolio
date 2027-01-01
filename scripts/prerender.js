/*
 * Build step 3 of 4 (see "build" in package.json):
 *   1. vite build                     -> dist/ (the browser app)
 *   2. vite build --ssr ...           -> dist-server/ (the same app, for Node)
 *   3. node scripts/prerender.js      -> one static HTML file per route, plus 404.html
 *   4. node scripts/generate-sitemap.js -> sitemap.xml (robots.txt is in public/)
 *
 * Each page gets its full content and its own <title>, description,
 * canonical link, Open Graph/Twitter tags and JSON-LD, so search engines and
 * link previews see a finished page without running any JavaScript.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const server = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
const { render, getRoutes, getHiddenRoutes, getHead, headHtml } = server;

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--head-->') || !template.includes('<!--app-->')) {
  throw new Error('dist/index.html is missing the <!--head--> or <!--app--> marker');
}

// Google shows about 160 characters; under 100 wastes the space.
const tooShortOrLong = [];
const checkDescription = (url, { description }) => {
  const n = [...description].length;
  if (n < 100 || n > 160) tooShortOrLong.push(`${url} (${n} characters)`);
};

function page(url) {
  const appHtml = render(url);
  const head = getHead(url);
  checkDescription(url, head);
  return template
    .replace('<!--head-->', headHtml(head))
    .replace('<!--app-->', appHtml);
}

async function write(file, html) {
  const out = path.join(dist, file);
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, html);
  console.log(`  ${path.relative(root, out)}`);
}

console.log('Prerendering:');
// Public pages, plus hidden ones (noindex, not linked, not in the sitemap).
const routes = [...getRoutes(), ...getHiddenRoutes()];
for (const url of routes) {
  const file = url === '/' ? 'index.html' : `${url.slice(1)}/index.html`;
  await write(file, page(url));
}
await write('404.html', page('/404'));

if (tooShortOrLong.length) {
  throw new Error(`Meta descriptions must be 100–160 characters. Fix: ${tooShortOrLong.join(', ')}`);
}

await fs.rm(serverDir, { recursive: true, force: true });
console.log(`Done: ${routes.length} pages.`);
