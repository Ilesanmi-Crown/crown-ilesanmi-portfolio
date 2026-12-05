/*
 * Every Markdown file in ./posts becomes a post. The front matter and HTML
 * are produced at build time by plugins/markdown-posts.js.
 */
const modules = import.meta.glob('./posts/*.md', { eager: true, import: 'default' });

/** All published posts, newest first. A post with `draft: true` in its front
 *  matter shows only in `npm run dev`: it is left out of the build, /notes and the sitemap. */
export const posts = Object.values(modules)
  .filter((p) => import.meta.env.DEV || !p.draft)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
