import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Page from '../components/Page.jsx';
import SmartLink from '../components/SmartLink.jsx';

export default function NotFound({ theme }) {
  return (
    <Page>
      <Header theme={theme} variant="case" />
      <main className="container-narrow">
        <section style={{ padding: '96px 0' }}>
          <h1 className="section__title">Page not found</h1>
          <p className="muted">
            That page doesn't exist. <SmartLink href="/">Go back home</SmartLink>.
          </p>
        </section>
        <Footer />
      </main>
    </Page>
  );
}
