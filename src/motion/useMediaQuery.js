import { useEffect, useState } from 'react';

/** Live boolean for a CSS media query. False on the server and the first render
 *  (so prerendered HTML hydrates cleanly), then the real value. */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
