/*
 * GSAP setup and the shared motion vocabulary for the site.
 * Plugins are registered once, here. Every component imports from this file.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { useEffect, useLayoutEffect } from 'react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** useLayoutEffect in the browser, useEffect while prerendering (no warning). */
export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* ---------- Tokens ---------- */
export const EASE_IN = 'power3.out'; // entrances
export const EASE_MOVE = 'power2.inOut'; // transitions
export const EASE_REVEAL = 'power3.inOut'; // clip-path image reveals

/* Conditions for gsap.matchMedia(). Reduced motion turns everything off. */
export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 768px)',
  mobile: '(max-width: 767px)',
  hover: '(hover: hover) and (pointer: fine)',
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Fonts ----------
 * SplitText must measure lines with the real fonts, so wait for them.
 * Capped so a slow font server never holds the page back for long. */
let fontsPromise;
export const fontsLoaded = () => typeof document === 'undefined' || !document.fonts || document.fonts.status === 'loaded';

export function fontsReady(timeout = 1200) {
  if (!fontsPromise) {
    const ready = document.fonts?.ready ?? Promise.resolve();
    fontsPromise = Promise.race([
      ready,
      new Promise((resolve) => setTimeout(resolve, timeout)),
    ]);
  }
  return fontsPromise;
}

/* ---------- useMotion ----------
 * useGSAP + gsap.matchMedia in one hook. `setup` runs only when the visitor
 * has not asked for reduced motion; with reduced motion nothing is hidden or
 * moved. Everything created inside is reverted on unmount or route change.
 *
 * setup receives:
 *   desktop / mobile / hover   booleans from MEDIA
 *   k                          distance scale: 1 on desktop, 0.5 on mobile
 *   q                          selector scoped to the component
 *   later(fn)                  run fn after fonts load, still inside this context
 */
export function useMotion(scope, setup, dependencies = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA, (ctx) => {
        const { motion, desktop, mobile, hover } = ctx.conditions;
        if (!motion) return undefined;

        let alive = true;
        const cleanups = [];
        const later = (fn) =>
          fontsReady().then(() => {
            if (alive) ctx.add(fn);
          });

        const result = setup({
          desktop,
          mobile,
          hover,
          k: desktop ? 1 : 0.5,
          q: gsap.utils.selector(scope),
          later,
          onCleanup: (fn) => cleanups.push(fn),
        });

        return () => {
          alive = false;
          cleanups.forEach((fn) => fn());
          if (typeof result === 'function') result();
        };
      });
      return () => mm.revert();
    },
    { scope, dependencies }
  );
}

/* ---------- Building blocks ---------- */

/**
 * Add a headline's line reveal to a load timeline. If the fonts are already
 * loaded it starts with the timeline; otherwise the headline stays hidden and
 * joins the timeline as soon as they arrive, so images and the rest never wait.
 */
export function riseHeadline(el, tl, { at = 0, later, ...vars } = {}) {
  if (!el) return;
  const start = (position) => {
    gsap.set(el, { autoAlpha: 1 });
    if (tl.isActive() || tl.time() < tl.duration()) riseLines(el, { timeline: tl, at: position, ...vars });
    else riseLines(el, vars); // the rest has already finished: play on its own
  };
  if (fontsLoaded()) {
    start(at);
  } else {
    gsap.set(el, { autoAlpha: 0 }); // hidden from JS only, never in CSS
    later(() => start(Math.max(at, tl.time())));
  }
}

/** Split an element into masked lines that rise into place. Reverts the split
 *  when done, so the text goes back to normal and reflows on resize.
 *  With `timeline`, the lines join it at `at` (default: the timeline's current time). */
export function riseLines(el, { delay = 0, duration = 0.8, stagger = 0.12, scrollTrigger, timeline, at } = {}) {
  if (!el) return null;
  const split = SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    aria: 'none', // lines keep the real words, so screen readers read it as normal
    autoSplit: !timeline, // re-split on resize and font load until it has played
    onSplit(self) {
      const tween = gsap.from(self.lines, {
        yPercent: 100,
        duration,
        stagger,
        delay: timeline ? 0 : delay,
        ease: EASE_IN,
        scrollTrigger,
        onComplete: () => self.revert(),
      });
      if (timeline) timeline.add(tween, at ?? timeline.time());
      return tween;
    },
  });
  return split;
}

/** Thin rule that draws in from the left. */
export function drawRule(el, vars = {}) {
  if (!el) return null;
  return gsap.from(el, {
    scaleX: 0,
    transformOrigin: '0% 50%',
    duration: 0.9,
    ease: EASE_IN,
    clearProps: 'transform',
    ...vars,
  });
}

/** Fade + rise. Clears transform afterwards so CSS hovers keep working. */
export function fadeUp(targets, { y = 16, ...vars } = {}) {
  return gsap.from(targets, {
    autoAlpha: 0,
    y,
    duration: 0.6,
    ease: EASE_IN,
    clearProps: 'transform,opacity,visibility',
    ...vars,
  });
}

/** Clip-path reveal from the bottom, with the image inside settling from a zoom. */
export function revealImage(frame, img, { scale = 1.15, duration = 1, ...vars } = {}) {
  const tl = gsap.timeline(vars);
  if (!frame) return tl;
  tl.fromTo(
    frame,
    { clipPath: 'inset(100% 0% 0% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', duration, ease: EASE_REVEAL, clearProps: 'clipPath' },
    0
  );
  if (img) tl.fromTo(img, { scale }, { scale: 1, duration, ease: EASE_REVEAL }, 0);
  return tl;
}

/** Image drifts inside its frame as it scrolls past. Desktop only (caller checks). */
export function parallax(frame, img, amount = 6) {
  if (!frame || !img) return null;
  return gsap.fromTo(
    img,
    { yPercent: -amount },
    {
      yPercent: amount,
      ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
    }
  );
}

/** Shorthand for a run-once scroll trigger. */
export const onEnter = (trigger, start = 'top 85%') => ({ trigger, start, once: true });
