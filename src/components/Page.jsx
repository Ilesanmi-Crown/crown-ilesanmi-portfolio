import { useRef } from 'react';
import { gsap, EASE_MOVE, useIsoLayoutEffect } from '../motion/gsap.js';
import { consumeFadeIn } from '../motion/transitions.js';

/** Page wrapper: fades the page in after a fallback (non View Transitions) navigation. */
export default function Page({ className = '', children }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    if (!consumeFadeIn() || !ref.current) return undefined;
    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: EASE_MOVE, clearProps: 'opacity' }
    );
    return () => tween.kill();
  }, []);

  return (
    <div ref={ref} className={`page ${className}`.trim()} data-page>
      {children}
    </div>
  );
}
