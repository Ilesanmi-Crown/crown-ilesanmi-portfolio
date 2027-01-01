/*
 * checklist.js
 * ------------------------------------------------------------------
 * The hidden /checklist signup page. It is reached only from Medium
 * links such as https://crownilesanm.me/checklist?from=jan-05
 * Nothing on the site links to it, it is not in the sitemap, and it
 * carries a noindex tag.
 *
 * ADDING A NEW ARTICLE
 *   Add a line to `campaigns` below: the tag used in ?from=, and the
 *   one-line intro shown above the form. Use the same tag as the tab
 *   name in the Google Sheet.
 * ------------------------------------------------------------------
 */

/* Google Apps Script web app that saves each signup in its date's tab.
 * It takes a JSON string { from, name, email, website } and answers
 * {"ok":true} or {"ok":false}. */
export const scriptUrl =
  'https://script.google.com/macros/s/AKfycbxXRMX3t59KarBxG3qHespPtFnD2LSExiczyQnl5s9Vo2unVTvjBxeChQ0aIRyXLbONog/exec';

/* One entry per Medium article: ?from=<tag> -> its article and intro line. */
export const campaigns = {
  'jan-05': { article: '5 things a business needs online', intro: 'You read about the 5 things a business needs online. This checklist lets you check yours in ten minutes.' },
  'jan-08': { article: 'More customers without ads', intro: 'Want more customers without paying for ads? Start by fixing what your website already gets wrong.' },
  'jan-12': { article: '10-minute website check', intro: 'Here is the 10-minute website check from the article, as a checklist you can keep and score.' },
  'jan-15': { article: 'Measurable business goals', intro: 'Measurable goals need a website that can deliver them. Check that yours can.' },
  'jan-19': { article: '20 website checks', intro: 'The 20 website checks, boiled down to the ten that matter most. Score your site in minutes.' },
  'jan-22': { article: 'Repeat customers', intro: 'Repeat customers come back to a website that is easy to use. See how yours measures up.' },
  'jan-26': { article: 'Website cost', intro: 'Before you spend on a website, check what your current one already does well and what it misses.' },
  'jan-29': { article: 'Mobile-friendly websites', intro: 'Most of your visitors are on a phone. This checklist shows whether your site works for them.' },
  'feb-02': { article: 'Resetting business goals', intro: 'Resetting your business goals? Make sure your website is ready to support them.' },
  'feb-05': { article: 'Property management marketing', intro: 'Property managers win clients online. Check that your website helps, not hurts.' },
  'feb-09': { article: 'Redesign or repair', intro: 'Redesign or repair? Score your site first, and let the result tell you.' },
  'feb-12': { article: 'Monthly website fixes', intro: 'Use this checklist for your monthly website fixes: ten checks, one score.' },
};

/* No tag, or one that isn't listed above. */
export const general = {
  tag: 'direct',
  intro: 'Ten quick checks that show whether your website is winning customers or losing them.',
};

export const form = {
  heading: 'Get the free 2027 Website Checklist',
  button: 'Send me the checklist',
  sending: 'Sending…',
  note: 'You’ll get the checklist now, plus a few emails from me about improving your website. Unsubscribe anytime.',
  retry: 'Sorry, that didn’t go through. Your details are still here: please try again.',
};

export const checklist = {
  heading: 'Your 2027 Website Checklist',
  intro: 'Tick each one your website gets right, then check your score.',
  items: [
    'The first screen says what you do, for whom and where.',
    'One clear button tells visitors what to do next.',
    'The site loads in under three seconds on mobile data.',
    'Everything can be read and tapped on a phone.',
    'Phone number and email are visible without searching.',
    'The contact form works. Test it today.',
    'Real reviews appear near the main button.',
    'Services and prices, or starting prices, are easy to find.',
    'Each page has its own title and description for Google.',
    'You can edit your own text and photos without a developer.',
  ],
  // Highest score first.
  scores: [
    { min: 8, range: '8–10', label: 'healthy' },
    { min: 5, range: '5–7', label: 'losing enquiries' },
    { min: 0, range: '0–4', label: 'needs a rebuild' },
  ],
  email: 'crownilesanmi.dev@gmail.com',
};
