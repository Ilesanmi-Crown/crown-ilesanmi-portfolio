import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import SmartLink from '../components/SmartLink.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import {
  site, hero, workSection, projects, about, experience, services, contact,
} from '../data/homedata.js';
import './Home.css';

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const countLabel = (n) => `${WORDS[n] ?? n} project${n === 1 ? '' : 's'}`;

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__text">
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
        <img src={hero.photo.src} alt={hero.photo.alt} />
        {hero.photo.caption && <figcaption>{hero.photo.caption}</figcaption>}
      </figure>
    </section>
  );
}

function Work() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);
  return (
    <section id="work" className="section">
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
  return (
    <section id="about" className="section section--split">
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
  return (
    <section id="experience" className="section section--split">
      <h2 className="section__title">{experience.heading}</h2>
      <ul className="section__body timeline">
        {experience.items.map((e) => (
          <li key={e.title} className="timeline__item">
            <div>
              <p className="timeline__title">{e.title}</p>
              <p className="muted small">{e.where}</p>
            </div>
            <span className="muted small">{e.when}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section">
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
  return (
    <section id="contact" className="section contact">
      <h2 className="contact__heading">{contact.heading}</h2>
      <p className="contact__body muted">{contact.body}</p>
      <div className="contact__row">
        <SmartLink href={contact.button.href} className="button button--solid">
          {contact.button.label}
        </SmartLink>
        <a href={`mailto:${site.email}`} className="email-link">
          {site.email}
        </a>
      </div>
    </section>
  );
}

export default function Home({ theme }) {
  return (
    <div className="page">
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
    </div>
  );
}
