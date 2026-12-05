/*
 * Writes dist/sitemap.xml. Runs last in `npm run build`.
 *
 * Every URL comes from the content itself, never a hand-typed list:
 *   /                    home
 *   /notes               the blog
 *   /notes/<slug>        each Markdown file in src/content/posts/ (drafts left out)
 *   /work/<slug>         each project in src/data/homedata.js
 *
 * Each URL must already exist as a prerendered page in dist/, or the build fails.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import matter from 'gray-matter';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const postsDir = path.join(root, 'src/content/posts');

const { site, projects } = await import(pathToFileURL(path.join(root, 'src/data/homedata.js')).href);

// Same rule as the canonical links (absoluteUrl in src/seo.js): "/" keeps its
// slash, every other path has none.
const absoluteUrl = (p) => `${site.url.replace(/\/$/, '')}${p === '/' ? '/' : p.replace(/\/$/, '')}`;

const ymd = (value) => {
  const d = value instanceof Date ? value : new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) throw new Error(`Not a date: ${value}`);
  return d.toISOString().slice(0, 10);
};
const today = ymd(new Date());

const xmlEscape = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// Blog posts: read front matter straight from the Markdown files.
const files = (await fs.readdir(postsDir)).filter((f) => f.endsWith('.md'));
const posts = [];
for (const file of files) {
  const { data } = matter(await fs.readFile(path.join(postsDir, file), 'utf8'));
  if (data.draft === true) continue;
  if (!data.slug || !data.date) throw new Error(`${file}: front matter needs "slug" and "date"`);
  // lastmod: when the post last changed (dateModified), else when it was published.
  posts.push({ slug: String(data.slug), date: ymd(data.dateModified || data.date) });
}
posts.sort((a, b) => (a.date < b.date ? 1 : -1));

const entries = [
  { path: '/', lastmod: today, changefreq: 'monthly', priority: '1.0' },
  { path: '/notes', lastmod: posts[0]?.date ?? today, changefreq: 'weekly', priority: '0.8' },
  ...posts.map((p) => ({ path: `/notes/${p.slug}`, lastmod: p.date, changefreq: 'monthly', priority: '0.7' })),
  ...projects.map((p) => ({ path: `/work/${p.slug}`, lastmod: today, changefreq: 'yearly', priority: '0.6' })),
];

// Every URL must be a real prerendered page.
const missing = [];
for (const { path: p } of entries) {
  const file = path.join(dist, p === '/' ? 'index.html' : `${p.slice(1)}/index.html`);
  try {
    await fs.access(file);
  } catch {
    missing.push(p);
  }
}
if (missing.length) throw new Error(`Sitemap URLs with no prerendered page in dist/: ${missing.join(', ')}`);

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map((e) =>
    [
      '  <url>',
      `    <loc>${xmlEscape(absoluteUrl(e.path))}</loc>`,
      `    <lastmod>${e.lastmod}</lastmod>`,
      `    <changefreq>${e.changefreq}</changefreq>`,
      `    <priority>${e.priority}</priority>`,
      '  </url>',
    ].join('\n')
  ),
  '</urlset>',
  '',
].join('\n');

await fs.writeFile(path.join(dist, 'sitemap.xml'), xml, 'utf8');
console.log(`sitemap.xml: ${entries.length} URLs`);
