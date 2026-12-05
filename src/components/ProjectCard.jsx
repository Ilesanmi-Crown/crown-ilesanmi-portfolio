import { useRef } from 'react';
import { useTransitionNavigate } from '../motion/transitions.js';

const isModified = (e) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

// `size="large"` is the featured project; the default is a grid card.
// Structure for motion: frame (clip-path reveal) > zoom (hover scale) > img (reveal scale + parallax).
export default function ProjectCard({ project, size = 'small' }) {
  const { slug, name, summary, label, cover } = project;
  const frameRef = useRef(null);
  const go = useTransitionNavigate();
  const href = `/work/${slug}`;

  const handleClick = (e) => {
    if (isModified(e)) return;
    e.preventDefault();
    go(href, { morphFrom: frameRef.current });
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`project project--${size}`}
    >
      <div ref={frameRef} className="project__frame media-frame">
        <div className="project__zoom">
          <img
            className="project__image"
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            style={{ objectPosition: cover.position || 'top' }}
          />
        </div>
      </div>
      <div className="project__caption">
        <h3 className="project__name">
          <span className="project__name-text">
            {name}
            <svg className="project__arrow" width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </span>
        </h3>
        <div className="project__text">
          <p className="project__summary">{summary}</p>
          <p className="project__label">{label}</p>
        </div>
      </div>
    </a>
  );
}
