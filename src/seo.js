/*
 * Title, description, social cards and structured data for every route.
 * Used twice: by the prerender script (written into each page's HTML) and by
 * <Head /> in the browser (kept up to date as you move between pages).
 */
import { site, socials, projects, notes } from './data/homedata.js';
import { posts, getPost } from './content/posts.js';

export const absoluteUrl = (path = '/') => `${site.url}${path === '/' ? '/' : path.replace(/\/$/, '')}`;

const person = {
  '@type': 'Person',
  name: site.name,
  jobTitle: site.jobTitle,
  url: absoluteUrl('/'),
  email: `mailto:${site.email}`,
  sameAs: socials.filter((s) => s.href.startsWith('http')).map((s) => s.href),
};

/** Public pages: each one is a static HTML file (and is in the sitemap). */
export function getRoutes() {
  return [
    '/',
    '/notes',
    ...posts.map((p) => `/notes/${p.slug}`),
    ...projects.map((p) => `/work/${p.slug}`),
  ];
}

/** Pages that exist as static HTML files but are hidden: not linked from the
 *  site, not in the sitemap, and marked noindex. */
export function getHiddenRoutes() {
  return ['/checklist'];
}

/** Head data for a path. Unknown paths get the "not found" page's head. */
export function getHead(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const base = {
    path,
    image: absoluteUrl(site.ogImage),
    imageAlt: `${site.name}, ${site.jobTitle}`,
    type: 'website',
    jsonLd: null,
    noindex: false,
  };

  if (path === '/') {
    return {
      ...base,
      title: site.title,
      description: site.description,
      jsonLd: { '@context': 'https://schema.org', ...person, image: absoluteUrl('/images/ilesanmi.jpg') },
    };
  }

  if (path === '/notes') {
    return { ...base, title: `${notes.title} — ${site.name}`, description: notes.description };
  }

  const post = path.startsWith('/notes/') && getPost(path.slice('/notes/'.length));
  if (post) {
    const url = absoluteUrl(path);
    return {
      ...base,
      title: `${post.title} — ${site.name}`,
      socialTitle: post.title,
      description: post.description,
      type: 'article',
      published: post.date,
      modified: post.dateModified,
      tags: post.tags,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.dateModified,
        author: { '@type': 'Person', name: site.name, url: site.url },
        publisher: { '@type': 'Person', name: site.name, url: site.url, image: absoluteUrl('/images/ilesanmi.jpg') },
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        image: base.image,
        keywords: post.tags.join(', '),
        inLanguage: 'en',
      },
    };
  }

  if (path === '/checklist') {
    return {
      ...base,
      title: `Free 2027 Website Checklist — ${site.name}`,
      description:
        'Get the free 2027 Website Checklist: ten quick checks that show whether your website is winning customers or losing them, with a simple score.',
      noindex: true,
    };
  }

  const project = path.startsWith('/work/') && projects.find((p) => `/work/${p.slug}` === path);
  if (project) {
    const image = project.heroImage ?? project.cover;
    return {
      ...base,
      title: `${project.name} — ${site.name}`,
      description: project.tagline || project.summary,
      image: image?.src ? absoluteUrl(image.src) : base.image,
      imageAlt: image?.alt || base.imageAlt,
    };
  }

  return {
    ...base,
    title: `Page not found — ${site.name}`,
    description: site.description,
    noindex: true,
  };
}

/** The tags <Head /> and the prerender script manage, as plain data. */
export function headTags(head) {
  const url = absoluteUrl(head.path);
  const socialTitle = head.socialTitle || head.title;
  const meta = [
    ['name', 'description', head.description],
    ['name', 'robots', head.noindex ? 'noindex' : 'index, follow'],
    ['property', 'og:type', head.type],
    ['property', 'og:site_name', site.name],
    ['property', 'og:title', socialTitle],
    ['property', 'og:description', head.description],
    ['property', 'og:url', url],
    ['property', 'og:image', head.image],
    ['property', 'og:image:alt', head.imageAlt],
    ['property', 'og:locale', 'en_GB'],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', socialTitle],
    ['name', 'twitter:description', head.description],
    ['name', 'twitter:image', head.image],
    ['name', 'twitter:url', url],
  ];
  if (head.published) meta.push(['property', 'article:published_time', head.published]);
  if (head.modified) meta.push(['property', 'article:modified_time', head.modified]);
  (head.tags || []).forEach((t) => meta.push(['property', 'article:tag', t]));
  return { title: head.title, canonical: url, meta, jsonLd: head.jsonLd };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Same tags as an HTML string, for the prerendered pages. */
export function headHtml(head) {
  const { title, canonical, meta, jsonLd } = headTags(head);
  const lines = [
    `<title>${esc(title)}</title>`,
    `<link rel="canonical" href="${esc(canonical)}" data-head />`,
    ...meta.map(([attr, key, value]) => `<meta ${attr}="${key}" content="${esc(value)}" data-head />`),
  ];
  if (jsonLd) {
    // "<" escaped so the JSON can never close the script tag early.
    lines.push(`<script type="application/ld+json" data-head>${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`);
  }
  return lines.join('\n    ');
}
