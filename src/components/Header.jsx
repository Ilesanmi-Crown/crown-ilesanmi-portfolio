import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SmartLink from './SmartLink.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { site, nav } from '../data/homedata.js';
import { gsap, ScrollTrigger, useMotion, EASE_IN, EASE_MOVE } from '../motion/gsap.js';
import './Header.css';

let introPlayed = false; // the load-in plays once per visit, not on every page

// `variant="case"` is the slimmer header used on case-study pages.
export default function Header({ theme, variant = 'home' }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const ref = useRef(null);
  const openRef = useRef(open);
  openRef.current = open;

  // Close the mobile menu whenever the page or section changes.
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useMotion(ref, () => {
    const header = ref.current;

    // First load: settle in from just above.
    if (!introPlayed) {
      introPlayed = true;
      gsap.from(header, { autoAlpha: 0, y: -8, duration: 0.5, delay: 0.1, ease: EASE_IN, clearProps: 'opacity,visibility' });
    }

    // Hide on the way down, return on the way up; always there at the top.
    let hidden = false;
    const setHidden = (value) => {
      if (value === hidden) return;
      hidden = value;
      gsap.to(header, { yPercent: value ? -100 : 0, duration: 0.35, ease: EASE_MOVE, overwrite: 'auto' });
    };

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll();
        if (y <= 120 || openRef.current) setHidden(false);
        else if (self.direction === 1) setHidden(true);
        else if (self.direction === -1) setHidden(false);
      },
    });

    // Tabbing into a hidden header brings it back.
    const onFocus = () => setHidden(false);
    header.addEventListener('focusin', onFocus);
    return () => header.removeEventListener('focusin', onFocus);
  });

  return (
    <header ref={ref} className={`header header--${variant}`} data-intro="load">
      <div className={`header__inner ${variant === 'case' ? 'container-narrow' : 'container'}`}>
        <SmartLink href="/" className="header__brand">
          {site.name}
        </SmartLink>

        {variant === 'case' ? (
          <div className="header__actions">
            <SmartLink href="#work" className="header__back link-draw">
              Back to work
            </SmartLink>
            <ThemeToggle theme={theme} />
          </div>
        ) : (
          <>
            <nav
              id="main-nav"
              aria-label="Main"
              className={`header__nav ${open ? 'is-open' : ''}`}
            >
              {nav.map((item) => (
                <SmartLink
                  key={item.label}
                  href={item.href}
                  external={item.external}
                  className="link-draw"
                  aria-current={item.href.startsWith('/') && location.pathname.startsWith(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </SmartLink>
              ))}
            </nav>
            <div className="header__actions">
              <ThemeToggle theme={theme} />
              <button
                type="button"
                className="icon-button header__menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="main-nav"
                onClick={() => setOpen((v) => !v)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
