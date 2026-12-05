import { useRef } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Page from '../components/Page.jsx';
import SmartLink from '../components/SmartLink.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SplitTextReveal from '../components/reactbits/SplitText.jsx';
import Magnet from '../components/reactbits/Magnet.jsx';
import useMediaQuery from '../motion/useMediaQuery.js';
import {
  gsap, SplitText, useMotion, riseLines, riseHeadline, drawRule, fadeUp, revealImage, parallax, onEnter, EASE_IN, MEDIA,
} from '../motion/gsap.js';
import {
  site, hero, workSection, projects, about, experience, services, contact,
} from '../data/homedata.js';
import './Home.css';

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const countLabel = (n) => `${WORDS[n] ?? n} project${n === 1 ? '' : 's'}`;

/** The section's top rule draws in, then its serif title rises, when it reaches 85% of the viewport. */
function sectionIntro(section, q, { title = true } = {}) {
  const trigger = onEnter(section, 'top 85%');
  drawRule(q('.section__rule'), { scrollTrigger: trigger });
  if (title) {
    riseLines(q('.section__title')[0], { delay: 0.15, duration: 0.7, stagger: 0.1, scrollTrigger: trigger });
  }
}

/** Real element for the section's top border, so it can animate. */
const Rule = () => <span className="section__rule" aria-hidden="true" />;

function Hero() {
  const ref = useRef(null);

  useMotion(ref, ({ q, k, desktop, later }) => {
    const heading = q('.hero__heading')[0];
    const frame = q('.hero__frame')[0];
    const img = q('.hero__frame img')[0];
    const intro = q('.hero__intro');
    const status = q('.hero__status');
    const buttons = q('.hero .button');
    const caption = q('.hero__photo figcaption');

    // One load timeline. Starts right away; the headline joins once fonts are in.
    const tl = gsap.timeline({ defaults: { ease: EASE_IN } });
    // On phones the photo sits below the intro and is the largest thing on
    // screen: it shows straight away instead of waiting for a reveal.
    if (desktop) tl.add(revealImage(frame, img, { scale: 1.15 }), 0.2);
    tl.fromTo(intro, { autoAlpha: 0, y: 16 * k }, { autoAlpha: 1, y: 0, duration: 0.6, clearProps: 'transform' }, 0.35);
    tl.fromTo(status, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0.5);
    tl.fromTo(
      buttons,
      { autoAlpha: 0, y: 16 * k },
      { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, clearProps: 'transform' },
      0.6
    );
    tl.fromTo(caption, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 1);
    riseHeadline(heading, tl, { at: 0, later, duration: 0.8, stagger: 0.12 });
  });

  return (
    <section ref={ref} id="top" className="hero">
      <div className="hero__text" data-intro="load">
        <h1 className="hero__heading">{hero.heading}</h1>
        <p className="hero__intro">{hero.intro}</p>
        {hero.available && (
          <p className="hero__status">
            <span className="dot" aria-hidden="true" />
            {hero.availabilityText}
          </p>
        )}
        <div className="button-row">
          <SmartLink href={hero.primaryButton.href} className="button button--solid">
            {hero.primaryButton.label}
          </SmartLink>
          <SmartLink href={hero.secondaryButton.href} className="button button--outline">
            {hero.secondaryButton.label}
          </SmartLink>
        </div>
      </div>
      <figure className="hero__photo">
        <div className="hero__frame media-frame" data-intro="desktop">
          <img
            src={hero.photo.src}
            srcSet={hero.photo.srcSet}
            sizes={hero.photo.srcSet ? '(min-width: 768px) 460px, calc(100vw - 40px)' : undefined}
            alt={hero.photo.alt}
            fetchpriority="high"
          />
        </div>
        {hero.photo.caption && <figcaption data-intro="load">{hero.photo.caption}</figcaption>}
      </figure>
    </section>
  );
}

function Work() {
  const ref = useRef(null);
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);

  useMotion(ref, ({ q, k, desktop }) => {
    sectionIntro(ref.current, q);

    q('.project').forEach((card, i) => {
      const frame = card.querySelector('.project__frame');
      const img = card.querySelector('.project__image');
      const caption = card.querySelector('.project__caption');
      const isFeatured = card.classList.contains('project--large');
      // Grid cards share a row on desktop, so stagger them.
      const offset = !isFeatured && desktop ? (i - (featured ? 1 : 0)) * 0.15 : 0;

      const tl = gsap.timeline({ scrollTrigger: onEnter(card, 'top 80%'), delay: offset });
      tl.add(revealImage(frame, img, { scale: 1.1 }), 0);
      tl.add(fadeUp(caption, { y: 16 * k }), 0.5);

      if (desktop) parallax(frame, img, 6);
    });
  });

  return (
    <section ref={ref} id="work" className="section">
      <Rule />
      <div className="section__head">
        <h2 className="section__title">{workSection.heading}</h2>
        <span className="muted small">{workSection.countLabel ?? countLabel(projects.length)}</span>
      </div>
      {featured && <ProjectCard project={featured} size="large" />}
      {rest.length > 0 && (
        <div className="project-grid">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      )}
    </section>
  );
}

function About() {
  const ref = useRef(null);

  useMotion(ref, ({ q, k }) => {
    sectionIntro(ref.current, q);

    // The lead sentence lights up word by word, from muted grey to ink, as you
    // read down the section. Colour rather than opacity, so every word keeps
    // readable contrast (--lit mixes the two colours; see .lead-word in Home.css).
    SplitText.create(q('.lead')[0], {
      type: 'words',
      wordsClass: 'lead-word',
      aria: 'none', // words stay real text; no aria-label on a <p>
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { '--lit': 0 },
          {
            '--lit': 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'center 45%', scrub: true },
          }
        ),
    });

    fadeUp(q('.section__body .muted'), {
      y: 16 * k,
      stagger: 0.1,
      delay: 0.3,
      scrollTrigger: onEnter(q('.section__body')[0], 'top 75%'),
    });
  });

  return (
    <section ref={ref} id="about" className="section section--split">
      <Rule />
      <h2 className="section__title">{about.heading}</h2>
      <div className="section__body">
        <p className="lead">{about.lead}</p>
        {about.paragraphs.map((text) => (
          <p key={text} className="muted body-lg">{text}</p>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const ref = useRef(null);

  useMotion(ref, ({ q, k }) => {
    sectionIntro(ref.current, q);

    const tl = gsap.timeline({ scrollTrigger: onEnter(q('.timeline')[0], 'top 80%') });
    q('.timeline__item').forEach((row, i) => {
      tl.add(drawRule(row.querySelector('.timeline__rule'), { duration: 0.7 }), i * 0.12);
      tl.add(fadeUp(row.querySelectorAll(':scope > :not(.timeline__rule)'), { y: 12 * k, duration: 0.5 }), i * 0.12 + 0.15);
    });
  });

  return (
    <section ref={ref} id="experience" className="section section--split">
      <Rule />
      <h2 className="section__title">{experience.heading}</h2>
      <ul className="section__body timeline">
        {experience.items.map((e) => (
          <li key={e.title} className="timeline__item">
            <div>
              <p className="timeline__title">{e.title}</p>
              <p className="muted small">{e.where}</p>
            </div>
            <span className="muted small">{e.when}</span>
            <span className="timeline__rule" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  const ref = useRef(null);

  useMotion(ref, ({ q, k }) => {
    sectionIntro(ref.current, q);
    const trigger = onEnter(q('.service-grid')[0], 'top 80%');
    fadeUp(q('.service'), { y: 24 * k, stagger: 0.12, scrollTrigger: trigger });
    fadeUp(q('.tools'), { y: 12 * k, delay: 0.45, scrollTrigger: trigger });
  });

  return (
    <section ref={ref} id="services" className="section">
      <Rule />
      <h2 className="section__title section__title--spaced">{services.heading}</h2>
      <div className="service-grid">
        {services.items.map((s) => (
          <div key={s.title} className="service">
            <h3 className="service__title">{s.title}</h3>
            <p className="muted">{s.body}</p>
          </div>
        ))}
      </div>
      {services.tools.length > 0 && (
        <p className="tools muted small">
          I work with {services.tools.slice(0, -1).join(', ')}
          {services.tools.length > 1 ? ' and ' : ''}
          {services.tools[services.tools.length - 1]}.
        </p>
      )}
    </section>
  );
}

function Contact() {
  const ref = useRef(null);
  const desktop = useMediaQuery(MEDIA.desktop);
  const magnetic = useMediaQuery(`${MEDIA.hover} and ${MEDIA.desktop}`);

  useMotion(ref, ({ q, k }) => {
    sectionIntro(ref.current, q, { title: false }); // the heading is the React Bits effect below
    const trigger = onEnter(ref.current, 'top 75%');
    fadeUp(q('.contact__body'), { y: 16 * k, delay: 0.45, scrollTrigger: trigger });
    fadeUp(q('.contact__row'), { y: 16 * k, delay: 0.55, scrollTrigger: trigger });
    drawRule(q('.email-link__line'), { duration: 0.8, delay: 0.9, scrollTrigger: trigger });
  });

  return (
    <section ref={ref} id="contact" className="section contact">
      <Rule />
      <SplitTextReveal
        text={contact.heading}
        tag="h2"
        className="contact__heading"
        splitType="chars"
        delay={35}
        duration={0.6}
        ease="power3.out"
        from={{ opacity: 0, y: desktop ? 40 : 20 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.25}
        rootMargin="0px"
        textAlign="left"
        clip={false}
        style={{ display: 'block' }}
      />
      <p className="contact__body muted">{contact.body}</p>
      <div className="contact__row">
        <Magnet padding={60} magnetStrength={6} maxOffset={8} disabled={!magnetic}>
          <SmartLink href={contact.button.href} className="button button--solid">
            {contact.button.label}
          </SmartLink>
        </Magnet>
        <a href={`mailto:${site.email}`} className="email-link">
          {site.email}
          <span className="email-link__line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default function Home({ theme }) {
  return (
    <Page>
      <Header theme={theme} />
      <main className="container">
        <Hero />
        <Work />
        <About />
        <Experience />
        <Services />
        <Contact />
        <Footer />
      </main>
    </Page>
  );
}
