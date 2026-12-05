/*
 * Page transitions between home and case studies.
 * - View Transitions API where supported: a short cross-fade, and the clicked
 *   project image morphs into the case study's main image.
 * - Elsewhere: the page fades out (0.3s), the next one fades in.
 * - Reduced motion: instant navigation.
 */
import { useCallback } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { gsap, EASE_MOVE, prefersReducedMotion } from './gsap.js';

export const MORPH_NAME = 'project-hero';

let fadeInNext = false;
/** True once, for the page that should fade in after a fallback transition. */
export const consumeFadeIn = () => {
  const value = fadeInNext;
  fadeInNext = false;
  return value;
};

export function useTransitionNavigate() {
  const navigate = useNavigate();

  return useCallback(
    (to, { morphFrom } = {}) => {
      const state = { morph: Boolean(morphFrom) };

      if (prefersReducedMotion()) {
        navigate(to);
        return;
      }

      if (document.startViewTransition) {
        if (morphFrom) morphFrom.style.viewTransitionName = MORPH_NAME;
        const transition = document.startViewTransition(() => {
          // Render the new page (and reset scroll) synchronously so the
          // browser captures it as the "after" state.
          flushSync(() => navigate(to, { state }));
        });
        transition.finished.finally(() => {
          if (morphFrom) morphFrom.style.viewTransitionName = '';
        });
        return;
      }

      const page = document.querySelector('[data-page]');
      if (!page) {
        navigate(to);
        return;
      }
      gsap.to(page, {
        opacity: 0,
        duration: 0.3,
        ease: EASE_MOVE,
        onComplete: () => {
          fadeInNext = true;
          navigate(to, { state: { morph: false } });
        },
      });
    },
    [navigate]
  );
}
