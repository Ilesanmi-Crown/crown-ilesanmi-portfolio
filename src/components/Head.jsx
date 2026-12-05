import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getHead, headTags } from '../seo.js';

/**
 * Keeps <title>, meta description, canonical link, social cards and JSON-LD
 * in step with the page as you move around. The prerendered HTML already has
 * the right tags for the page it was loaded on (see scripts/prerender.js);
 * this only matters after client-side navigation.
 */
export default function Head() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, canonical, meta, jsonLd } = headTags(getHead(pathname));
    document.title = title;
    document.head.querySelectorAll('[data-head]').forEach((el) => el.remove());

    const add = (tag, attrs, text) => {
      const el = document.createElement(tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      el.setAttribute('data-head', '');
      if (text) el.textContent = text;
      document.head.appendChild(el);
    };
    add('link', { rel: 'canonical', href: canonical });
    meta.forEach(([attr, key, content]) => add('meta', { [attr]: key, content }));
    if (jsonLd) add('script', { type: 'application/ld+json' }, JSON.stringify(jsonLd));
  }, [pathname]);

  return null;
}
