import { useEffect, useLayoutEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import NotFound from './pages/NotFound.jsx';
import useTheme from './hooks/useTheme.js';
import SmoothScroll, { scrollToTarget } from './motion/SmoothScroll.jsx';
import { ScrollTrigger, fontsReady } from './motion/gsap.js';
import { site } from './data/homedata.js';

// On a new page: jump to its #section, or to the top. Runs before paint, so
// the page is already in place when it fades in. Same-page # links scroll
// themselves (see SmartLink) and mark the navigation as handled.
function ScrollManager() {
  const { pathname, hash, state, key } = useLocation();

  useLayoutEffect(() => {
    if (state?.handled) return;
    if (hash && document.getElementById(hash.slice(1))) {
      scrollToTarget(hash, { immediate: true });
    } else {
      scrollToTarget(0, { immediate: true });
    }
    ScrollTrigger.refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash, key]);

  return null;
}

export default function App() {
  const themeControls = useTheme();

  useEffect(() => {
    document.title = site.title;
    // Real fonts can change line breaks and heights: re-measure triggers.
    fontsReady().then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <SmoothScroll />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home theme={themeControls} />} />
        <Route path="/work/:slug" element={<CaseStudy theme={themeControls} />} />
        <Route path="*" element={<NotFound theme={themeControls} />} />
      </Routes>
    </>
  );
}
