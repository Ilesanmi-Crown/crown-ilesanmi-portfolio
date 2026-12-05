/*
 * Build step 3 of 3 (see "build" in package.json):
 *   1. vite build                     -> dist/ (the browser app)
 *   2. vite build --ssr ...           -> dist-server/ (the same app, for Node)
 *   3. node scripts/prerender.js      -> one static HTML file per route,
 *                                        plus 404.html, sitemap.xml, robots.txt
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
const { render, getRoutes, getHead, headHtml, absoluteUrl, posts } = server;

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--head-->') || !template.includes('<!--app-->')) {
  throw new Error('dist/index.html is missing the <!--head--> or <!--app--> marker');
}

function page(url) {
  const appHtml = render(url);
  return template
    .replace('<!--head-->', headHtml(getHead(url)))
    .replace('<!--app-->', appHtml);
}

async function write(file, html) {
  const out = path.join(dist, file);
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, html);
  console.log(`  ${path.relative(root, out)}`);
}

console.log('Prerendering:');
const routes = getRoutes();
for (const url of routes) {
  const file = url === '/' ? 'index.html' : `${url.slice(1)}/index.html`;
  await write(file, page(url));
}
await write('404.html', page('/404'));

// sitemap.xml: every route; posts carry their date.
const postDates = new Map(posts.map((p) => [`/notes/${p.slug}`, p.updated || p.date]));
const today = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((url) =>
    [
      '  <url>',
      `    <loc>${absoluteUrl(url)}</loc>`,
      `    <lastmod>${postDates.get(url) || today}</lastmod>`,
      '  </url>',
    ].join('\n')
  ),
  '</urlset>',
  '',
].join('\n');
await write('sitemap.xml', sitemap);

await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`);

await fs.rm(serverDir, { recursive: true, force: true });
console.log(`Done: ${routes.length} pages.`);
