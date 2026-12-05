import { useEffect, useState } from 'react';

const KEY = 'theme';

// Follows the visitor's system setting until they pick a theme with the toggle.
export default function useTheme() {
  const [choice, setChoice] = useState(() => {
    try {
      return localStorage.getItem(KEY); // 'light' | 'dark' | null
    } catch {
      return null;
    }
  });

  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  );

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return undefined;
    const onChange = (e) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const theme = choice ?? (systemDark ? 'dark' : 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setChoice(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable: theme still changes for this visit */
    }
  };

  return { theme, toggle };
}
