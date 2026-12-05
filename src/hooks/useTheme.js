import { useEffect, useLayoutEffect, useState } from 'react';

const KEY = 'theme';
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const readChoice = () => {
  try {
    return localStorage.getItem(KEY); // 'light' | 'dark' | null
  } catch {
    return null;
  }
};

// Follows the visitor's system setting until they pick a theme with the toggle.
// Pages are prerendered, so the first render matches the server (no stored
// choice, light system); the real values are read before the first paint.
// A stored choice is also applied by a tiny script in index.html, so the
// page never flashes the wrong colours while JavaScript loads.
export default function useTheme() {
  const [state, setState] = useState({ ready: false, choice: null, systemDark: false });

  useIsoLayoutEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    setState({ ready: true, choice: readChoice(), systemDark: mq?.matches ?? false });
    if (!mq) return undefined;
    const onChange = (e) => setState((s) => ({ ...s, systemDark: e.matches }));
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const theme = state.choice ?? (state.systemDark ? 'dark' : 'light');

  useEffect(() => {
    if (state.ready) document.documentElement.dataset.theme = theme;
  }, [theme, state.ready]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setState((s) => ({ ...s, choice: next }));
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable: theme still changes for this visit */
    }
  };

  return { theme, toggle };
}
