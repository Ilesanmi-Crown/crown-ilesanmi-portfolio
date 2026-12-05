import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export default function NotFound({ theme }) {
  return (
    <div className="page">
      <Header theme={theme} variant="case" />
      <main className="container-narrow">
        <section style={{ padding: '96px 0' }}>
          <h1 className="section__title">Page not found</h1>
          <p className="muted">
            That page doesn't exist. <Link to="/">Go back home</Link>.
          </p>
        </section>
        <Footer />
      </main>
    </div>
  );
}
