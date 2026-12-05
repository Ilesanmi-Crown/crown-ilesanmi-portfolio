/*
 * Every Markdown file in ./posts becomes a post. The front matter and HTML
 * are produced at build time by plugins/markdown-posts.js.
 */
const modules = import.meta.glob('./posts/*.md', { eager: true, import: 'default' });

/** All posts, newest first. */
export const posts = Object.values(modules).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
