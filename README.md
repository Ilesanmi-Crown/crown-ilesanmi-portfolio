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
npm run build    # production build in dist/
```

## Editing content
All text, links, images and projects live in **`src/data/homedata.js`**.
To add a project, copy the PROJECT TEMPLATE at the bottom of that file into
the `projects` array. It shows up in "Selected work" and gets its own page at
`/work/<slug>`. Put images in `public/images/`.

My CV is at `public/files/crown-ilesanmi-cv.pdf`. To update it, replace that file
with a new one of the same name (or change `site.cvUrl`).

## Project structure
```
src/
  data/homedata.js        all site content
  pages/Home.jsx          home page sections
  pages/CaseStudy.jsx     one template for every project page
  components/             Header, Footer, ProjectCard, ThemeToggle, SmartLink
  styles/global.css       colours (light + dark), type, buttons
  hooks/useTheme.js       dark mode: follows the system, toggle remembers a choice
```

`vercel.json` sends every route to `index.html`, so `/work/lightout` works on Vercel.
