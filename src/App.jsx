import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Notes from './pages/Notes.jsx';
import Note from './pages/Note.jsx';
import NotFound from './pages/NotFound.jsx';
import Checklist from './pages/Checklist.jsx';
import Head from './components/Head.jsx';
import useTheme from './hooks/useTheme.js';
import SmoothScroll, { scrollToTarget } from './motion/SmoothScroll.jsx';
import { ScrollTrigger, fontsReady, useIsoLayoutEffect } from './motion/gsap.js';

// On a new page: jump to its #section, or to the top. Runs before paint, so
// the page is already in place when it fades in. Same-page # links scroll
// themselves (see SmartLink) and mark the navigation as handled.
function ScrollManager() {
  const { pathname, hash, state, key } = useLocation();

  useIsoLayoutEffect(() => {
    if (state?.handled) return;
    // Top first: if the old page was scrolled further than the new one is
    // tall, the browser has clamped the scroll and Lenis must catch up before
    // it can measure where a #section is.
    scrollToTarget(0, { immediate: true });
    if (hash && document.getElementById(hash.slice(1))) {
      scrollToTarget(hash, { immediate: true });
    }
    ScrollTrigger.refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash, key]);

  return null;
}

// Pages are prerendered, so their content is in the HTML before the
// JavaScript arrives. Until it does, index.html keeps the few elements that
// animate in on load hidden ([data-intro] in index.html); once every component has set its
// starting state (layout effects run child-first, so this one runs last),
// they are handed over to the animations.
function Hydrated() {
  useIsoLayoutEffect(() => {
    document.documentElement.classList.add('is-ready');
  }, []);
  return null;
}

export default function App() {
  const themeControls = useTheme();

  useEffect(() => {
    // Real fonts can change line breaks and heights: re-measure triggers.
    fontsReady().then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <Head />
      <SmoothScroll />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home theme={themeControls} />} />
        <Route path="/work/:slug" element={<CaseStudy theme={themeControls} />} />
        <Route path="/notes" element={<Notes theme={themeControls} />} />
        <Route path="/notes/:slug" element={<Note theme={themeControls} />} />
        {/* Hidden: reached only from Medium links, never linked from the site. */}
        <Route path="/checklist" element={<Checklist theme={themeControls} />} />
        <Route path="*" element={<NotFound theme={themeControls} />} />
      </Routes>
      <Hydrated />
    </>
  );
}
