/*
 * homedata.js
 * ------------------------------------------------------------------
 * Every word, link and image on the site lives in this one file.
 * Change something here and the page updates; you never need to
 * touch the components.
 *
 * ADDING A NEW PROJECT
 *   1. Put its images in /public/images/ (e.g. /public/images/myapp-home.jpg).
 *   2. Copy the PROJECT TEMPLATE at the bottom of this file into the
 *      `projects` array, fill it in, and give it a unique `slug`.
 *   3. That's it. It appears in "Selected work" on the home page and
 *      gets its own case-study page at /work/<slug>.
 *
 *   - The project with `featured: true` shows large at the top of
 *     "Selected work". Only the first featured project is used that way.
 *   - Projects show in the order they appear in the array.
 *   - "Next project" at the bottom of a case study follows that order too.
 *   - Any case-study section you leave empty ('' or []) is simply hidden.
 *
 * Text in [square brackets] is a placeholder still waiting for your words.
 * ------------------------------------------------------------------
 */

/* ---------- You ---------- */
export const site = {
  name: 'Crown Ilesanmi',
  jobTitle: 'Frontend Developer',
  // Your live domain, no trailing slash. Used for canonical links, the
  // sitemap, social cards and structured data.
  url: 'https://crownilesanm.me',
  // Browser-tab and Google title for the home page.
  title: 'Crown Ilesanmi — Frontend Developer in Lagos | Web Apps & Websites',
  // Image shown when a page is shared on social media (1200×630, in /public).
  ogImage: '/og/default.png',
  // Home page description for Google and social cards. Keep it 100–160
  // characters: the build stops if any page's description is outside that.
  description:
    'Crown Ilesanmi is a frontend developer in Lagos building fast, accessible web apps and websites with React for startups, businesses and nonprofits.',
  email: 'crownilesanmi.dev@gmail.com',
  // Put your CV in /public/files/ with this exact name, or change the path.
  cvUrl: '/files/crown-ilesanmi-cv.pdf',
  year: 2026,
};

/* ---------- Top navigation ---------- */
// `href` starting with "#" scrolls to a section on the home page.
export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Notes', href: '/notes' }, // the blog: posts live in src/content/posts/
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Résumé', href: site.cvUrl, external: true },
];

/* ---------- Notes (the blog) ----------
 * Each post is a Markdown file in src/content/posts/. See the README. */
export const notes = {
  title: 'Notes',
  intro: 'Writing on pricing, building websites and web apps, and working as a freelance frontend developer.',
  description:
    'Notes by Crown Ilesanmi, a frontend developer in Lagos: honest pricing, how websites and web apps get built, and freelancing.',
  // The box at the end of every post.
  cta: {
    heading: 'Work with me',
    body: 'Need a website, a web app or a frontend developer for your product? Tell me what you are building.',
    button: { label: 'Send a message', href: `mailto:${site.email}` },
  },
};

/* ---------- Social links (footer) ---------- */
export const socials = [
  { label: 'GitHub', href: 'https://github.com/Ilesanmi-Crown' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/crown-ilesanmi-3898212b0' },
  { label: 'Email', href: `mailto:${site.email}` },
];

/* ---------- Intro / hero ---------- */
export const hero = {
  heading: "Hey, I'm Crown Ilesanmi.",
  intro:
    'Frontend developer in Lagos, building websites and web apps that work, not just look good.',
  available: true, // set to false to hide the yellow dot line
  availabilityText: 'Taking on new projects',
  primaryButton: { label: 'Email me', href: `mailto:${site.email}` },
  secondaryButton: { label: 'Download CV', href: site.cvUrl },
  photo: {
    src: '/images/ilesanmi.jpg',
    // Optional smaller copy for phones (same photo, 720px wide).
    srcSet: '/images/ilesanmi-720.jpg 720w, /images/ilesanmi.jpg 968w',
    alt: 'Crown Ilesanmi',
    caption: 'Ilesanmi in Lagos, 2026',
  },
};

/* ---------- Selected work section ---------- */
export const workSection = {
  heading: 'Selected work',
  // Leave as null to count automatically ("Three projects"), or write your own.
  countLabel: null,
};

/* ---------- Projects ---------- */
export const projects = [
  {
    slug: 'lightout', // used in the URL: /work/lightout
    featured: true,
    name: 'Lightout',

    // Card on the home page
    summary:
      'Offline-first AI study assistant. Turns notes into study packs and keeps working without internet.',
    label: 'Hackathon project, 2026. React, Vite, Firebase AI Logic.',
    cover: {
      src: '/images/lightout-home.jpg',
      alt: 'Lightout home screen with study packs',
      position: 'top', // CSS object-position: 'top', 'center', 'center 30%'…
    },

    // Case-study page
    kicker: 'Hackathon project, 2026',
    tagline:
      'A study assistant that turns your notes into study packs, then keeps working when the power or the internet goes off.',
    details: [
      { label: 'Role', value: 'Design and development' },
      { label: 'Event', value: '#BuildHybridAI 2026' },
      { label: 'Stack', value: 'React, Vite, Firebase' },
      { label: 'Live', value: 'Open the app', href: 'https://lightout-a0fc2.web.app' },
    ],
    heroImage: {
      src: '/images/lightout-home.jpg',
      alt: 'Lightout home screen showing saved study packs',
      position: 'top',
    },
    problem: [
      'Students in Lagos lose power and data all the time. Most AI study tools stop working the moment the connection drops, often right when you need them.',
      "I wanted a study tool that does the heavy AI work while you have data, then keeps helping you revise when the light goes and the connection drops. A few friends already use it, so I'm still building it after the hackathon.",
    ],
    steps: [
      { title: 'Add your notes', body: 'Upload a PDF, a Word file or a photo of handwritten notes.' },
      {
        title: 'Get a study pack',
        body: 'The cloud builds the pack once: explanations, key terms, examples and a quiz.',
      },
      {
        title: 'Study offline',
        body: 'Gemini Nano on your device answers questions and marks your quiz with no connection.',
      },
    ],
    built: [
      'Uploads for lecture notes, PDFs, Word documents and photos of handwritten notes.',
      'Study packs with explanations, key terms, worked examples and 30+ quiz questions, made with Gemini through Firebase AI Logic.',
      'A hybrid flow: the cloud builds each pack once, then Gemini Nano in Chrome answers questions and marks answers offline.',
      'Parallel generation, retries and a fallback model through Remote Config, so packs still get made when a call fails.',
      'An offline-first PWA stored in IndexedDB, protected by Firebase App Check and deployed to Firebase Hosting with GitHub Actions.',
    ],
    // Give a `src` to show a real screenshot; without one a labelled placeholder shows.
    // `width` and `height` (the image's pixel size) keep it uncropped.
    screens: [
      {
        caption: 'Uploading notes',
        src: '/images/lightout-new-pack.jpg',
        width: 720,
        height: 737,
        alt: 'Lightout’s New study pack screen: a pack titled Concept of accounting, course code Acc201, with ten Word and PDF files uploaded and ready, and a Build pack button.',
      },
      {
        caption: 'Quiz on a study pack',
        src: '/images/lightout-quiz.jpg',
        width: 720,
        height: 696,
        alt: 'Lightout quiz on the ECO 241 Health economics pack: question 1 of 10 asks what economic factor drives the emigration of Nigerian doctors and nurses, with a box to answer in your own words and a Mark my answer button.',
      },
    ],
    learned: [
      "Splitting the work between the cloud and the device was the hardest part: deciding what Gemini builds once online, and what Gemini Nano can handle offline without breaking. I also learned to design for failure first. Retries, a fallback model and saving everything locally made the app feel reliable on a bad network. Next, I'm adding a simpler offline mode, with flashcards and self-marked answers, for phones that can't run Gemini Nano, so Lightout works for every student.",
    ],
  },

  {
    slug: 'chresthos',
    featured: false,
    name: 'Chresthos Empowerment Foundation',
    summary: 'Website for a nonprofit supporting children and young people across Nigeria.',
    label: 'Nonprofit website. Deployed on Vercel.',
    cover: {
      src: '/images/chresthos-home.png',
      alt: 'Chresthos Foundation homepage',
      position: 'top',
    },
    kicker: 'Freelance build',
    tagline:
      'The full website for a nonprofit dedicated to empowering children, young people and communities across Nigeria.',
    details: [
      { label: 'Role', value: 'Design and development' },
      { label: 'Client', value: 'Chresthos Empowerment Foundation' },
      { label: 'Hosting', value: 'Vercel' },
      {
        label: 'Live',
        value: 'Visit the site',
        href: 'https://www.chresthosempowermentfoundation.com',
      },
    ],
    heroImage: {
      src: '/images/chresthos-home.png',
      alt: 'Chresthos Foundation homepage',
      position: 'top',
    },
    problem: [
      "Chresthos supports children, young people and communities across Nigeria, but they had no website. They needed a site that explains their mission clearly, builds trust with donors, and makes it easy to get involved or donate.",
    ],
    steps: [],
    built: [
      'Designed and developed the full website, from the design brief to the live site.',
      'A responsive, SEO-optimised build that works on phones as well as desktops.',
      'End-to-end delivery, including deployment on Vercel.',
    ],
    screens: [],
    learned: [
      "Designing for a nonprofit is about trust. Real photos, a clear mission and obvious ways to help matter more than effects. I also took the project from brief to a live, search-friendly site on Vercel, which taught me to plan SEO from the start instead of adding it at the end.",
    ],
  },

  {
    slug: 'oc-tech',
    featured: false,
    name: 'O.C. Tech Nig. Ltd',
    summary: 'One-page site for a Lagos heavy-equipment company, with WhatsApp contact.',
    label: 'Company website. Live at octechnig.com.',
    cover: {
      src: '/images/octech-home.jpg',
      alt: 'O.C. Tech homepage with a forklift',
      position: 'center',
    },
    kicker: 'Freelance build',
    tagline:
      'Website for a Lagos industrial equipment company that sells and services forklifts, cranes, generators, solar street lights and heavy-machinery spare parts.',
    details: [
      { label: 'Role', value: 'Design and development' },
      { label: 'Client', value: 'O.C. Tech Nig. Ltd' },
      { label: 'Type', value: 'Single-page site' },
      { label: 'Live', value: 'octechnig.com', href: 'https://octechnig.com' },
    ],
    heroImage: {
      src: '/images/octech-home.jpg',
      alt: 'O.C. Tech homepage with a forklift',
      position: 'center',
    },
    problem: [
      "O.C. Tech sells and services forklifts, cranes, generators, solar street lights and spare parts, but customers had no easy way to see what they offer online. They needed a simple site that shows their products and services and gets buyers talking to them fast.",
    ],
    steps: [],
    built: [
      'A responsive single-page site with services and products sections.',
      'A WhatsApp contact button so customers can reach the team in one tap.',
      'A map link to the company’s location.',
      'Delivered live at octechnig.com.',
    ],
    screens: [],
    learned: [
      "For this business, the best feature was the simplest: a WhatsApp button, because that's how their customers already prefer to talk. Keeping it to one fast page with a map link meant a buyer could go from finding them to messaging them in seconds.",
    ],
  },
];

/* ---------- About ---------- */
export const about = {
  heading: 'About',
  lead: "I'm a self-taught developer studying Economics at the University of Lagos.",
  paragraphs: [
    'I started taking client work in 2024 and now run a small freelance practice alongside my degree.',
    'I handle the whole job, from scoping and proposals to design, build, launch and revisions. I write clean code and care that what I ship actually works.',
  ],
};

/* ---------- Experience ---------- */
export const experience = {
  heading: 'Experience',
  items: [
    { title: 'Freelance frontend developer', where: 'Self-employed, Lagos', when: '2024 to now' },
    { title: 'B.Sc. Economics', where: 'University of Lagos', when: '2025 to now' },
    { title: 'Lightout, #BuildHybridAI hackathon', where: 'Offline-first AI study assistant', when: '2026' },
  ],
};

/* ---------- How I can help ---------- */
export const services = {
  heading: 'How I can help',
  items: [
    { title: 'Websites', body: 'Fast, responsive sites for businesses, nonprofits and creatives.' },
    { title: 'Figma to code', body: 'Your designs turned into clean, pixel-accurate React pages.' },
    { title: 'Web apps', body: 'React front ends connected to REST APIs and Firebase.' },
  ],
  tools: [
    'HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'CSS Modules',
    'Django REST Framework', 'Firebase', 'Git', 'Vercel',
  ],
};

/* ---------- Get in touch ---------- */
export const contact = {
  heading: 'Get in touch',
  body: "Have a project in mind, or just want to say hello? Send me a message and I'll get back to you within a day.",
  button: { label: 'Send a message', href: `mailto:${site.email}` },
};

/* ------------------------------------------------------------------
 * PROJECT TEMPLATE — copy into `projects` above and fill in.
 *
 * {
 *   slug: 'my-project',
 *   featured: false,
 *   name: 'My Project',
 *   summary: 'One line on what it is.',
 *   label: 'Type of project, year. Main tools.',
 *   cover: { src: '/images/my-project.jpg', alt: 'Describe the image', position: 'top' },
 *
 *   kicker: 'Client project, 2026',
 *   tagline: 'One or two sentences for the top of the case study.',
 *   details: [
 *     { label: 'Role', value: 'Design and development' },
 *     { label: 'Stack', value: 'React, Firebase' },
 *     { label: 'Live', value: 'Visit the site', href: 'https://…' },
 *   ],
 *   heroImage: { src: '/images/my-project.jpg', alt: 'Describe the image', position: 'top' },
 *   problem: ['Paragraph one.', 'Paragraph two.'],
 *   steps: [{ title: 'Step', body: 'What happens.' }],
 *   built: ['Feature one.', 'Feature two.'],
 *   screens: [{ caption: 'Screen name', src: '/images/my-project-2.jpg', alt: 'Describe it' }],
 *   learned: ['What you learned.'],
 * },
 * ------------------------------------------------------------------ */
