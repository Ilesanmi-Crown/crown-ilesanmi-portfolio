import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import SmartLink from '../components/SmartLink.jsx';
import NotFound from './NotFound.jsx';
import { site, projects } from '../data/homedata.js';
import './CaseStudy.css';

const has = (list) => Array.isArray(list) && list.length > 0;

export default function CaseStudy({ theme }) {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    document.title = project ? `${project.name} — ${site.name}` : site.title;
    return () => {
      document.title = site.title;
    };
  }, [project]);

  if (!project) return <NotFound theme={theme} />;

  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const image = project.heroImage ?? project.cover;

  return (
    <div className="page case">
      <Header theme={theme} variant="case" />

      <main>
        <div className="container-narrow">
          <section className="case__intro">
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
            <img
              className="case__hero-image"
              src={image.src}
              alt={image.alt}
              style={{ objectPosition: image.position || 'top' }}
            />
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
                    <img src={s.src} alt={s.alt || s.caption} loading="lazy" />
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
            <Link to={`/work/${next.slug}`} className="next-project">
              <span>
                <span className="muted small next-project__label">Next project</span>
                <span className="next-project__name">{next.name}</span>
              </span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          )}

          <Footer />
        </div>
      </main>
    </div>
  );
}
