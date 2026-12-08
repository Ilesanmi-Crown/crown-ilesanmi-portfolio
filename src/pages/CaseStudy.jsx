import { useRef } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Page from '../components/Page.jsx';
import SmartLink from '../components/SmartLink.jsx';
import NotFound from './NotFound.jsx';
import { projects } from '../data/homedata.js';
import {
  gsap, ScrollTrigger, useMotion, riseLines, riseHeadline, fadeUp, revealImage, parallax, onEnter, EASE_IN,
} from '../motion/gsap.js';
import { MORPH_NAME } from '../motion/transitions.js';
import './CaseStudy.css';

const has = (list) => Array.isArray(list) && list.length > 0;

// Keyed by slug so moving to the next project starts the page (and its motion) fresh.
export default function CaseStudy({ theme }) {
  const { slug } = useParams();
  return <CaseStudyPage key={slug} slug={slug} theme={theme} />;
}

function CaseStudyPage({ slug, theme }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const { state } = useLocation();
  const ref = useRef(null);
  // Arrived by clicking a project image: the browser morphs it into place,
  // so the main image skips its own reveal.
  const morphed = Boolean(state?.morph) && typeof document !== 'undefined' && typeof document.startViewTransition === 'function';

  useMotion(ref, ({ q, k, desktop, later }) => {
    if (!q('.case__intro').length) return;
    const kicker = q('.case__intro > .small');
    const title = q('.case__title')[0];
    const tagline = q('.case__tagline');
    const details = q('.case__details');
    const frame = q('.case__hero-frame')[0];
    const img = q('.case__hero-image')[0];

    // One load timeline. Starts right away; the title joins once fonts are in.
    const tl = gsap.timeline({ defaults: { ease: EASE_IN } });
    tl.fromTo(kicker, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0);
    tl.fromTo(tagline, { autoAlpha: 0, y: 16 * k }, { autoAlpha: 1, y: 0, duration: 0.6, clearProps: 'transform' }, 0.45);
    tl.fromTo(details, { autoAlpha: 0, y: 16 * k }, { autoAlpha: 1, y: 0, duration: 0.6, clearProps: 'transform' }, 0.55);
    if (frame && !morphed) {
      if (ScrollTrigger.isInViewport(frame, 0.05)) tl.add(revealImage(frame, img, { scale: 1.1 }), 0.35);
      else revealImage(frame, img, { scale: 1.1, scrollTrigger: onEnter(frame, 'top 85%') });
    }
    riseHeadline(title, tl, { at: 0.1, later, duration: 0.8, stagger: 0.12 });

    if (desktop && frame) parallax(frame, img, 5);

    // Section titles rise in.
    q('.case__heading').forEach((h) => {
      riseLines(h, { duration: 0.7, stagger: 0.1, scrollTrigger: onEnter(h, 'top 85%') });
    });

    // How it works: numbers pop, then their text.
    const steps = q('.steps')[0];
    if (steps) {
      const tl = gsap.timeline({ scrollTrigger: onEnter(steps, 'top 80%') });
      q('.steps__item').forEach((item, i) => {
        tl.fromTo(
          item.querySelector('.steps__number'),
          { scale: 0.6, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.7)', clearProps: 'transform' },
          i * 0.15
        );
        tl.add(fadeUp(item.querySelector('.steps__number + div'), { y: 8 * k, duration: 0.5 }), i * 0.15 + 0.15);
      });
    }

    // What I built
    const built = q('.built')[0];
    if (built) fadeUp(q('.built li'), { y: 12 * k, duration: 0.5, stagger: 0.06, scrollTrigger: onEnter(built, 'top 85%') });

    // Screenshots
    const screens = q('.screens')[0];
    if (screens) {
      const tl = gsap.timeline({ scrollTrigger: onEnter(screens, 'top 80%') });
      q('.screens > *').forEach((item, i) => {
        const shotFrame = item.querySelector('.screens__frame') || item;
        tl.add(revealImage(shotFrame, item.querySelector('img'), { scale: 1.1 }), i * 0.15);
      });
    }
  });

  if (!project) return <NotFound theme={theme} />;

  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const image = project.heroImage ?? project.cover;

  return (
    <Page className="case">
      <Header theme={theme} variant="case" />

      <main ref={ref}>
        <div className="container-narrow">
          <section className="case__intro" data-intro="load">
            {project.kicker && <p className="muted small">{project.kicker}</p>}
            <h1 className="case__title">{project.name}</h1>
            {project.tagline && <p className="case__tagline muted">{project.tagline}</p>}
            {has(project.details) && (
              <dl className="case__details">
                {project.details.map((d) => (
                  <div key={d.label}>
                    <dt className="muted">{d.label}</dt>
                    <dd>{d.href ? <SmartLink href={d.href}>{d.value}</SmartLink> : d.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        </div>

        {image && (
          <div className="container">
            <div className="case__hero-frame media-frame" style={{ viewTransitionName: MORPH_NAME }} data-intro="load">
              <img
                className="case__hero-image"
                fetchpriority="high"
                src={image.src}
                alt={image.alt}
                style={{ objectPosition: image.position || 'top' }}
              />
            </div>
          </div>
        )}

        <div className="container-narrow">
          {has(project.problem) && (
            <section className="case__section">
              <h2 className="case__heading">The problem</h2>
              {project.problem.map((t, i) => (
                <p key={i} className={i > 0 ? 'muted' : undefined}>{t}</p>
              ))}
            </section>
          )}

          {has(project.steps) && (
            <section className="case__section">
              <h2 className="case__heading">How it works</h2>
              <ol className="steps">
                {project.steps.map((s, i) => (
                  <li key={s.title} className="steps__item">
                    <span className="steps__number" aria-hidden="true">{i + 1}</span>
                    <div>
                      <p className="steps__title">{s.title}</p>
                      <p className="muted small">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {has(project.built) && (
            <section className="case__section">
              <h2 className="case__heading">What I built</h2>
              <ul className="built">
                {project.built.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          )}

          {has(project.screens) && (
            <div className="screens">
              {project.screens.map((s) =>
                s.src ? (
                  <figure key={s.caption} className="screens__item">
                    <div
                      className="screens__frame media-frame"
                      style={s.width && s.height ? { aspectRatio: `${s.width} / ${s.height}` } : undefined}
                    >
                      <img
                        src={s.src}
                        alt={s.alt || s.caption}
                        width={s.width}
                        height={s.height}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption className="muted small">{s.caption}</figcaption>
                  </figure>
                ) : (
                  <div key={s.caption} className="screens__placeholder muted small">
                    [Screenshot: {s.caption.toLowerCase()}]
                  </div>
                )
              )}
            </div>
          )}

          {has(project.learned) && (
            <section className="case__section">
              <h2 className="case__heading">What I learned</h2>
              {project.learned.map((t, i) => (
                <p key={i} className="muted">{t}</p>
              ))}
            </section>
          )}

          {next && (
            <SmartLink href={`/work/${next.slug}`} className="next-project">
              <span>
                <span className="muted small next-project__label">Next project</span>
                <span className="next-project__name">{next.name}</span>
              </span>
              <svg className="next-project__arrow" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </SmartLink>
          )}

          <Footer />
        </div>
      </main>
    </Page>
  );
}
