/*
 * Lenis smooth scrolling for the whole site, driven by GSAP's ticker so
 * ScrollTrigger and Lenis share one clock. Off entirely with reduced motion.
 */
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger, MEDIA } from './gsap.js';

let lenis = null;

export const getLenis = () => lenis;

// Gentle ease-out for wheel scrolling.
const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
// power2.inOut, for scrolling to a section.
const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * Scroll to a number, a '#id' or an element.
 * Smooth with Lenis (0.9s, power2.inOut); a plain jump without it.
 * The header offset comes from `scroll-padding-top` on <html> (global.css),
 * which both Lenis and native scrolling respect.
 */
export function scrollToTarget(target, { immediate = false } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (target !== 0 && !el) return;

  if (lenis) {
    lenis.scrollTo(target === 0 ? 0 : el, {
      duration: 0.9,
      easing: easeInOutQuad,
      immediate,
      force: true,
    });
  } else if (target === 0) {
    window.scrollTo(0, 0);
  } else {
    el.scrollIntoView({ block: 'start' });
  }

  // Keep keyboard users' place: move focus to the section without jumping.
  if (el && target !== 0) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add({ motion: MEDIA.motion, mobile: MEDIA.mobile }, (ctx) => {
      const { motion, mobile } = ctx.conditions;
      if (!motion) return undefined;

      lenis = new Lenis({
        duration: mobile ? 0.9 : 1.1,
        easing: easeOutQuart,
        smoothWheel: true,
        syncTouch: false, // never take over native touch scrolling
        wheelMultiplier: mobile ? 0.9 : 1,
        autoRaf: false,
      });

      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis?.destroy();
        lenis = null;
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
