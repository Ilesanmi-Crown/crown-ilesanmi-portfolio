/*
 * Used only at build time by scripts/prerender.js: renders one route to HTML.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';

export { getRoutes, getHead, headHtml, absoluteUrl } from './seo.js';
export { site } from './data/homedata.js';
export { posts } from './content/posts.js';

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}
