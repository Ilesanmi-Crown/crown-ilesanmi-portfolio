import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Page from '../components/Page.jsx';
import SmartLink from '../components/SmartLink.jsx';
import { notes } from '../data/homedata.js';
import { posts } from '../content/posts.js';
import './Notes.css';

/** /notes: every post, newest first. */
export default function Notes({ theme }) {
  return (
    <Page className="notes-page">
      <Header theme={theme} />
      <main className="container">
        <div className="reading">
          <header className="notes__head">
            <h1 className="notes__title">{notes.title}</h1>
            <p className="notes__intro muted">{notes.intro}</p>
          </header>

          {posts.length > 0 ? (
            <ol className="notes-list">
              {posts.map((post) => (
                <li key={post.slug}>
                  <SmartLink href={`/notes/${post.slug}`} className="notes-list__link">
                    <p className="note-meta">
                      <time dateTime={post.date}>{post.dateLabel}</time>
                      <span aria-hidden="true"> · </span>
                      {post.readingTime} min read
                    </p>
                    <h2 className="notes-list__title">{post.title}</h2>
                    <p className="notes-list__desc muted">{post.description}</p>
                  </SmartLink>
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted">The first note is on its way.</p>
          )}
        </div>
        <Footer />
      </main>
    </Page>
  );
}
