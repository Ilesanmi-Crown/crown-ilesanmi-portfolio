# Crown Ilesanmi — Portfolio

My personal site: who I am, selected work, and how to reach me.

**Live:** [crownilesanmi.me](https://crownilesanmi.me)

## About
I'm a self-taught frontend developer in Lagos, Nigeria, studying Economics at the University of Lagos. I build websites and web apps that work, not just look good.

## Featured work
- **Lightout**: offline-first AI study assistant (#BuildHybridAI 2026)
- **Chresthos Empowerment Foundation**: nonprofit website
- **O.C. Tech Nig. Ltd**: company website

## Built with
- React + Vite
- Plain CSS (no frameworks)
- Instrument Serif and Inter fonts
- Deployed on Vercel

## Features
- Warm editorial design that follows your system's light or dark setting
- Responsive, mobile-first layout
- Case study page for each project
- Accessible: keyboard navigation, good contrast, reduced-motion support

## Run locally
```bash
npm install
npm run dev
npm run build    # production build in dist/, every page prerendered to static HTML
npm run preview  # serve dist/ locally
```

## Editing content
All text, links, images and projects live in **`src/data/homedata.js`**.
To add a project, copy the PROJECT TEMPLATE at the bottom of that file into
the `projects` array. It shows up in "Selected work" and gets its own page at
`/work/<slug>`. Put images in `public/images/`.

My CV is at `public/files/crown-ilesanmi-cv.pdf`. To update it, replace that file
with a new one of the same name (or change `site.cvUrl`).

## Writing a note (the blog)
Posts are Markdown files in **`src/content/posts/`**. To publish one, add a file
like `src/content/posts/my-post.md` that starts with:

```markdown
---
title: "The post title"
description: "One or two sentences. Used under the title, on /notes and by Google."
date: 2026-12-05
slug: my-post
tags: [pricing, freelancing]
---

The first paragraph… Use `## Headings` for sections (not `#`: the title is the page's only h1).
```

It appears at the top of `/notes` (newest first) and gets its own page at
`/notes/<slug>`, its own title, description, social card and structured data,
and a line in `sitemap.xml`. Tables, links and `- [ ]` checklists are styled
for you. Markdown becomes HTML at build time (`plugins/markdown-posts.js`).

## SEO and prerendering
`npm run build` builds the app, then renders every route to its own HTML file
(`scripts/prerender.js`), so search engines and link previews get full pages
without running JavaScript. Each page gets a title, meta description, canonical
URL, Open Graph and Twitter tags and JSON-LD (`src/seo.js`). The build also
writes `sitemap.xml`, `robots.txt` and `404.html`.

The domain lives in one place: `site.url` in `src/data/homedata.js`. The
default social image is `public/og/default.png` (1200×630).

## Project structure
```
src/
  data/homedata.js        all site content
  content/posts/*.md      blog posts (Notes)
  pages/Home.jsx          home page sections
  pages/CaseStudy.jsx     one template for every project page
  pages/Notes.jsx         /notes: list of posts
  pages/Note.jsx          /notes/:slug: one post
  seo.js                  titles, descriptions, social tags, JSON-LD per route
  entry-server.jsx        renders a route to HTML at build time
  components/             Header, Footer, ProjectCard, ThemeToggle, SmartLink, Head
  styles/global.css       colours (light + dark), type, buttons
  hooks/useTheme.js       dark mode: follows the system, toggle remembers a choice
plugins/markdown-posts.js  Markdown -> HTML at build time
scripts/prerender.js       static HTML per route, sitemap.xml, robots.txt, 404.html
public/fonts/              Inter and Instrument Serif, self-hosted (SIL Open Font License)
```

Every route is a real HTML file in `dist/`, so Vercel serves `/notes/my-post`
directly and unknown URLs get `404.html`.

## Motion
Built with [GSAP](https://gsap.com) (ScrollTrigger, SplitText, `useGSAP`), [Lenis](https://github.com/darkroomengineering/lenis) smooth scrolling, and two [React Bits](https://reactbits.dev) components (SplitText for "Get in touch", Magnet for "Send a message", plain-CSS versions in `src/components/reactbits/`).

- `src/motion/gsap.js` registers the plugins once and holds the shared helpers (line reveals, rule draws, image reveals, parallax).
- `src/motion/SmoothScroll.jsx` runs Lenis on GSAP's ticker.
- `src/motion/transitions.js` handles page transitions (View Transitions API, with a fade fallback).
- With **reduced motion** on, there is no smooth scroll, parallax or text splitting, and everything shows immediately.
- Nothing is hidden in CSS: initial states are set from JavaScript, so content still shows if a script fails.
