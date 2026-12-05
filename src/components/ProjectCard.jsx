import { Link } from 'react-router-dom';

// `size="large"` is the featured project; the default is a grid card.
export default function ProjectCard({ project, size = 'small' }) {
  const { slug, name, summary, label, cover } = project;
  return (
    <Link to={`/work/${slug}`} className={`project project--${size}`}>
      <img
        className="project__image"
        src={cover.src}
        alt={cover.alt}
        loading="lazy"
        style={{ objectPosition: cover.position || 'top' }}
      />
      <div className="project__caption">
        <h3 className="project__name">{name}</h3>
        <div className="project__text">
          <p className="project__summary">{summary}</p>
          <p className="project__label">{label}</p>
        </div>
      </div>
    </Link>
  );
}
