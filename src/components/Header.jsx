import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SmartLink from './SmartLink.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { site, nav } from '../data/homedata.js';
import './Header.css';

// `variant="case"` is the slimmer header used on case-study pages.
export default function Header({ theme, variant = 'home' }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the page or section changes.
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header header--${variant}`}>
      <div className={`header__inner ${variant === 'case' ? 'container-narrow' : 'container'}`}>
        <Link to="/" className="header__brand">
          {site.name}
        </Link>

        {variant === 'case' ? (
          <div className="header__actions">
            <SmartLink href="#work" className="header__back">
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
                <SmartLink key={item.label} href={item.href} external={item.external}>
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
