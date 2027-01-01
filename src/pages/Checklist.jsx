import { useEffect, useId, useRef, useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Page from '../components/Page.jsx';
import { scriptUrl, campaigns, general, form, checklist } from '../data/checklist.js';
import './Checklist.css';

/** ?from=jan-05 -> { tag: 'jan-05', intro }. Missing or unknown -> 'direct'. */
function readCampaign(search) {
  const raw = new URLSearchParams(search).get('from');
  const tag = raw ? raw.trim().toLowerCase() : '';
  return campaigns[tag] ? { tag, intro: campaigns[tag].intro } : general;
}

/** Sends one signup. Resolves true only when the script answers {"ok":true}. */
async function sendSignup(data) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(scriptUrl, {
      method: 'POST',
      // A "simple" request: no CORS preflight, which Apps Script can't answer.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
      redirect: 'follow', // Apps Script answers from a redirected URL
      signal: controller.signal,
    });
    if (!res.ok) return false;
    const json = await res.json();
    return json?.ok === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * /checklist: a hidden signup page for the 2027 Website Checklist.
 * Reached only from Medium links; noindex and left out of the sitemap.
 */
export default function Checklist({ theme }) {
  // The page is prerendered without a query string, so it starts on the
  // general form and switches to the article's version once it runs in the
  // browser (before anyone can submit).
  const [campaign, setCampaign] = useState(general);
  const [values, setValues] = useState({ name: '', email: '', website: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | error | done
  const [emailError, setEmailError] = useState('');
  const sendingRef = useRef(false);
  const doneRef = useRef(null);
  const emailRef = useRef(null);
  const id = useId();

  useEffect(() => {
    setCampaign(readCampaign(window.location.search));
  }, []);

  useEffect(() => {
    if (status === 'done') doneRef.current?.focus();
  }, [status]);

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (field === 'email' && emailError) setEmailError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sendingRef.current) return; // block double submissions

    const email = values.email.trim();
    if (!email || !emailRef.current.checkValidity()) {
      setEmailError(email ? 'Please enter a valid email address.' : 'Please enter your email address.');
      emailRef.current.focus();
      return;
    }

    sendingRef.current = true;
    setStatus('sending');
    const ok = await sendSignup({
      from: campaign.tag,
      name: values.name.trim(),
      email,
      website: values.website.trim(),
    });
    sendingRef.current = false;
    setStatus(ok ? 'done' : 'error'); // on error the typed values stay in place
  };

  const sending = status === 'sending';

  return (
    <Page className="checklist-page">
      <Header theme={theme} />
      <main className="container">
        <div className="checklist-col">
          {status !== 'done' ? (
            <section className="signup" aria-labelledby={`${id}-heading`}>
              <h1 id={`${id}-heading`} className="signup__title">{form.heading}</h1>
              <p className="signup__intro muted">{campaign.intro}</p>

              <form className="signup__form" onSubmit={handleSubmit} noValidate aria-busy={sending}>
                <div className="field">
                  <label htmlFor={`${id}-name`}>
                    Name <span className="field__hint">(optional)</span>
                  </label>
                  <input
                    id={`${id}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={update('name')}
                  />
                </div>

                <div className="field">
                  <label htmlFor={`${id}-email`}>Email</label>
                  <input
                    ref={emailRef}
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={emailError ? 'true' : undefined}
                    aria-describedby={emailError ? `${id}-email-error` : undefined}
                    value={values.email}
                    onChange={update('email')}
                  />
                  {emailError && (
                    <p id={`${id}-email-error`} className="field__error">{emailError}</p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor={`${id}-website`}>
                    Website <span className="field__hint">(optional)</span>
                  </label>
                  <input
                    id={`${id}-website`}
                    name="website"
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    autoCapitalize="off"
                    spellCheck="false"
                    placeholder="yourbusiness.com"
                    value={values.website}
                    onChange={update('website')}
                  />
                </div>

                <button type="submit" className="button button--solid signup__button" disabled={sending}>
                  {sending ? form.sending : form.button}
                </button>

                <p className="signup__note muted">{form.note}</p>

                <p className="signup__status" role="alert">
                  {status === 'error' ? form.retry : ''}
                </p>
              </form>
            </section>
          ) : (
            <ChecklistResult headingRef={doneRef} />
          )}
        </div>
        <Footer />
      </main>
    </Page>
  );
}

/** Shown after a successful signup: the checklist, scored as you tick. */
function ChecklistResult({ headingRef }) {
  const [ticked, setTicked] = useState(() => checklist.items.map(() => false));
  const score = ticked.filter(Boolean).length;
  const band = checklist.scores.find((s) => score >= s.min);
  const id = useId();

  const toggle = (i) => setTicked((t) => t.map((v, j) => (j === i ? !v : v)));

  return (
    <section className="result" aria-labelledby={`${id}-heading`}>
      <p className="result__thanks">You’re in. Here’s your checklist.</p>
      <h1 id={`${id}-heading`} ref={headingRef} tabIndex={-1} className="signup__title">
        {checklist.heading}
      </h1>
      <p className="signup__intro muted">{checklist.intro}</p>

      <ol className="check-list">
        {checklist.items.map((item, i) => (
          <li key={item}>
            <label className="check-list__item">
              <input type="checkbox" checked={ticked[i]} onChange={() => toggle(i)} />
              <span className="check-list__box" aria-hidden="true" />
              <span className="check-list__num" aria-hidden="true">{i + 1}.</span>
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ol>

      <div className="score" aria-live="polite">
        <p className="score__total">
          Your score: <strong>{score}</strong>/10 <span className="muted">· {band.label}</span>
        </p>
        <ul className="score__bands">
          {checklist.scores.map((s) => (
            <li key={s.range} className={s === band ? 'is-current' : undefined}>
              <strong>{s.range}</strong> {s.label}
            </li>
          ))}
        </ul>
      </div>

      <p className="result__outro">
        Want me to look at your site? Email{' '}
        <a href={`mailto:${checklist.email}?subject=${encodeURIComponent('My website checklist score')}`}>
          {checklist.email}
        </a>{' '}
        with your score and website.
      </p>
    </section>
  );
}
