import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import NotFound from './pages/NotFound.jsx';
import useTheme from './hooks/useTheme.js';
import { site } from './data/homedata.js';

// Scroll to a #section after navigating, or to the top on a new page.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const themeControls = useTheme();

  useEffect(() => {
    document.title = site.title;
  }, []);

  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home theme={themeControls} />} />
        <Route path="/work/:slug" element={<CaseStudy theme={themeControls} />} />
        <Route path="*" element={<NotFound theme={themeControls} />} />
      </Routes>
    </>
  );
}
