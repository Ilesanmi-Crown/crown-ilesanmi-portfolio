/*
 * Vite plugin: turns each Markdown post in src/content/posts/ into a small
 * JS module at build time: { title, description, date, slug, tags, html, ... }.
 * The Markdown library never ships to the browser; only the finished HTML does.
 */
import matter from 'gray-matter';
import { Marked } from 'marked';

const WORDS_PER_MINUTE = 230;

const stripTags = (html) => html.replace(/<[^>]+>/g, '');
const slugify = (text) =>
  stripTags(text)
    .toLowerCase()
    .replace(/&[a-z]+;|&#\d+;/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** '2026-12-05' (or a Date) -> { iso: '2026-12-05', label: '5 December 2026' }. Always UTC. */
function toDate(value, file) {
  const d = value instanceof Date ? value : new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) throw new Error(`${file}: "date" must look like 2026-12-05`);
  return {
    iso: d.toISOString().slice(0, 10),
    label: `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`,
  };
}

function createMarked() {
  const marked = new Marked({ gfm: true });
  let tables = 0;
  marked.use({
    renderer: {
      // h2/h3 get ids, so every section can be linked to.
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        return `<h${depth} id="${slugify(inner)}">${inner}</h${depth}>\n`;
      },
      // "- [ ]" items: a drawn square tick, not a form control.
      checkbox() {
        return '<span class="checklist__tick" aria-hidden="true"></span>';
      },
    },
    hooks: {
      postprocess(html) {
        return html
          // Lists made only of "- [ ]" items become a checklist.
          .replace(/<ul>\n(?=<li><span class="checklist__tick")/g, '<ul class="checklist">\n')
          // Tables scroll sideways on small screens; the wrapper is focusable
          // so keyboard users can scroll it too.
          .replace(/<table>/g, () => {
            tables += 1;
            return `<div class="table-scroll" role="region" aria-label="Table ${tables}, scrolls sideways" tabindex="0"><table>`;
          })
          .replace(/<\/table>/g, '</table></div>')
          // Links to other sites open in a new tab.
          .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
      },
    },
  });
  return marked;
}

export default function markdownPosts() {
  return {
    name: 'markdown-posts',
    enforce: 'pre',
    transform(source, id) {
      if (!id.endsWith('.md') || !id.includes('/content/posts/')) return null;
      const file = id.split('/').pop();
      const { data, content } = matter(source);

      for (const key of ['title', 'description', 'date', 'slug']) {
        if (!data[key]) throw new Error(`${file}: frontmatter is missing "${key}"`);
      }

      const html = createMarked().parse(content);
      const words = stripTags(html).split(/\s+/).filter(Boolean).length;
      const date = toDate(data.date, file);
      // Optional: when the post was last changed. Defaults to the publish date.
      const modified = data.dateModified ? toDate(data.dateModified, file) : date;

      const post = {
        title: String(data.title),
        description: String(data.description),
        slug: String(data.slug),
        date: date.iso,
        dateLabel: date.label,
        dateModified: modified.iso,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        draft: data.draft === true,
        readingTime: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
        html,
      };
      return { code: `export default ${JSON.stringify(post)};`, map: null };
    },
  };
}

