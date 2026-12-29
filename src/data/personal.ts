export interface AcademicMetric {
  id: string;
  label: string;
  value: string;
  detail: string;
  /** Optional unit label (leave blank until exact SGPA/CGPA format is confirmed) */
  note: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  href: string;
  external: boolean;
  ariaLabel: string;
}

export const PERSONAL = {
  brandWordmark: 'DAKSH PRAJAPATI',
  fullName: 'Daksh Prajapati',
  primaryIdentity: 'AI & DATA SCIENCE ENTHUSIAST',
  secondaryIdentity: 'COMPUTER SCIENCE UNDERGRADUATE | CREATIVE DEVELOPER',
  location: 'Udaipur, India',
  availability: 'Open to learning, collaboration and opportunities.',
  tagline: 'CURIOUS MIND. DISCIPLINED APPROACH. CREATIVE EXECUTION.',
  footerStatement: 'DESIGNED WITH CURIOSITY. DEVELOPED WITH PURPOSE.',
  heroHeadlineLines: ['EXPLORING INTELLIGENCE.', 'BUILDING POSSIBILITIES.'],
  heroDescription:
    "I'm Daksh Prajapati, a Computer Science undergraduate exploring Artificial Intelligence, Data Science and creative technology. I enjoy learning, experimenting and transforming ideas into meaningful digital experiences.",

  aboutHeading: 'MORE THAN JUST CODE.',
  aboutParagraphs: [
    "I'm Daksh Prajapati, a second-year B.Tech Computer Science student at Mohan Lal Sukhadia University, Udaipur.",
    "My curiosity lies in Artificial Intelligence and Data Science, where I'm developing my understanding of intelligent systems, data-driven thinking and emerging technologies.",
    "I'm also interested in frontend development because I enjoy combining creativity with technology to build engaging digital experiences.",
    'I consider myself a focused learner, creative thinker and someone who values leadership, teamwork and continuous improvement.',
    'Outside technology, I spend time developing discipline and confidence through boxing, karate and Wushu.',
    'I believe growth comes from curiosity, consistency and the willingness to keep exploring.',
  ],
  aboutMantra: 'LEARN. EXPLORE. CREATE. REPEAT.',

  education: {
    heading: 'THE LEARNING JOURNEY.',
    university: 'Mohan Lal Sukhadia University, Udaipur',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science',
    currentYear: 'Second Year',
    // Keep school name, graduation year, and enrollment number omitted until supplied.
    metrics: [
      {
        id: 'class-12',
        label: 'Class 12 — PCM',
        value: '93.40%',
        detail: 'Physics, Chemistry & Mathematics',
        note: 'Higher Secondary',
      },
      {
        id: 'sem-1',
        label: 'First Semester',
        value: '8.34',
        detail: 'B.Tech Computer Science',
        // Update note to 'SGPA' or 'CGPA' once confirmed against university transcript.
        note: 'Semester Grade',
      },
      {
        id: 'sem-2',
        label: 'Second Semester',
        value: '8.00',
        detail: 'B.Tech Computer Science',
        // Update note to 'SGPA' or 'CGPA' once confirmed against university transcript.
        note: 'Semester Grade',
      },
    ] as AcademicMetric[],
  },

  contact: {
    heading: "LET'S CREATE SOMETHING MEANINGFUL.",
    description:
      "Have an interesting idea, collaboration opportunity or project in mind? I'm always interested in connecting with people who love building, learning and exploring technology.",
    email: 'pdaksh510@gmail.com',
    /**
     * Optional Formspree endpoint to activate real message delivery.
     * Example: 'https://formspree.io/f/yourFormId'
     * Leave empty to keep the form in validated preview mode with direct mailto fallback.
     */
    formEndpoint: '',
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'pdaksh510-droid',
      href: 'https://github.com/pdaksh510-droid',
      external: true,
      ariaLabel: 'Visit Daksh Prajapati on GitHub (opens in a new tab)',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'daksh-prajapati-6458b9393',
      href: 'https://www.linkedin.com/in/daksh-prajapati-6458b9393/',
      external: true,
      ariaLabel: 'Connect with Daksh Prajapati on LinkedIn (opens in a new tab)',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'pdaksh510@gmail.com',
      href: 'mailto:pdaksh510@gmail.com',
      external: false,
      ariaLabel: 'Send an email to Daksh Prajapati at pdaksh510@gmail.com',
    },
  ] as SocialLink[],

  /**
   * Centralized photograph registry.
   * Replace any file inside public/assets/images/ without editing components.
   */
  images: {
    heroPortrait: {
      src: '/assets/images/daksh-gdg-cloud-portrait.jpg',
      alt: 'Daksh Prajapati standing beside the Google Developer Groups Cloud Udaipur display',
      caption: 'GDG Cloud Udaipur · 2026',
    },
    aboutPortrait: {
      src: '/assets/images/daksh-gemini-portrait.jpg',
      alt: 'Daksh Prajapati standing next to the Gemini installation at Cloud Community Days Udaipur',
      caption: 'Exploring AI & Cloud · Udaipur',
    },
    devfestBackdrop: {
      src: '/assets/images/daksh-devfest-backdrop.jpg',
      alt: 'Daksh Prajapati in front of the DevFest Udaipur cultural backdrop',
      caption: 'DevFest Udaipur · GDG Udaipur',
    },
    devfestStage: {
      src: '/assets/images/daksh-devfest-stage.jpg',
      alt: 'Daksh Prajapati beside the DevFest Udaipur stage lettering',
      caption: 'DevFest Udaipur · Stage',
    },
    devfestCollage: {
      src: '/assets/images/devfest-udaipur-collage.jpg',
      alt: 'DevFest Udaipur 26 December 2026 highlights collage featuring Daksh Prajapati attendee badge',
      caption: '26 December 2026 · Highlights',
    },
    cloudBadges: {
      src: '/assets/images/gdg-cloud-attendee-badges.jpg',
      alt: 'Attendee badges and wristbands at Google Cloud Community Days Udaipur',
      caption: 'Attendee Passes · GDG Cloud Udaipur',
    },
    cloudStage: {
      src: '/assets/images/gdg-cloud-stage-2026.jpg',
      alt: 'Google Developer Groups Cloud Community Days 2026 Udaipur main auditorium screen',
      caption: 'Cloud Community Days · 2026',
    },
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'work', label: 'Work' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'beyond-code', label: 'Beyond Code' },
  { id: 'contact', label: 'Contact' },
] as const;
