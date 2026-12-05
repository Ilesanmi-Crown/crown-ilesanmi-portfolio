import { useParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Page from '../components/Page.jsx';
import SmartLink from '../components/SmartLink.jsx';
import NotFound from './NotFound.jsx';
import { notes, projects } from '../data/homedata.js';
import { getPost } from '../content/posts.js';
import './Notes.css';

/** /notes/:slug: one post. The HTML comes from its Markdown file, built ahead of time. */
export default function Note({ theme }) {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound theme={theme} />;

  return (
    <Page className="note-page">
      <Header theme={theme} />
      <main className="container">
        <article className="reading note">
          <header className="note__head">
            <p className="note-meta">
              <time dateTime={post.date}>{post.dateLabel}</time>
              <span aria-hidden="true"> · </span>
              {post.readingTime} min read
            </p>
            <h1 className="note__title">{post.title}</h1>
            <p className="note__desc muted">{post.description}</p>
          </header>

          {/* Built at compile time from our own Markdown file, not user input. */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>

        <div className="reading">
          <aside className="cta-box" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="cta-box__title">{notes.cta.heading}</h2>
            <p className="muted">{notes.cta.body}</p>
            <SmartLink href={notes.cta.button.href} className="button button--solid">
              {notes.cta.button.label}
            </SmartLink>
          </aside>

          {projects.length > 0 && (
            <nav className="note-work" aria-labelledby="note-work-heading">
              <h2 id="note-work-heading" className="note-work__title">Selected work</h2>
              <ul>
                {projects.map((p) => (
                  <li key={p.slug}>
                    <SmartLink href={`/work/${p.slug}`} className="note-work__link">
                      <span className="note-work__name">{p.name}</span>
                      <span className="muted small">{p.label}</span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        <Footer />
      </main>
    </Page>
  );
}
