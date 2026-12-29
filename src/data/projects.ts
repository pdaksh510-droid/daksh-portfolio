export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Artificial Intelligence'
  | 'Data Science'
  | 'Personal Experiments';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  year: string;
  /** Controls asymmetrical editorial grid sizing */
  layout: 'wide' | 'tall' | 'standard';
  repoName: string;
  /** Optional accent motif for projects without an uploaded screenshot yet */
  monogram: string;
}

export interface PracticeRepo {
  name: string;
  description: string;
  url: string;
  year: string;
  focus: string;
}

export const PROJECTS_HEADING = 'IDEAS INTO INTERFACES.';

export const PROJECTS_EMPTY_STATE = {
  headline: 'GOOD IDEAS START WITH CURIOSITY.',
  description:
    "I'm currently exploring, experimenting and building. New work will appear here as ideas turn into projects.",
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Development',
  'Artificial Intelligence',
  'Data Science',
  'Personal Experiments',
];

/**
 * Verified public repositories sourced directly from https://github.com/pdaksh510-droid
 * To add a new project or screenshot, append an object below or replace `image`.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'uiwallpapers',
    index: '01',
    title: 'UIwallpapers',
    subtitle: 'Wallpaper Discovery & Preview Studio',
    category: 'Web Development',
    description:
      'A responsive desktop and mobile wallpaper platform featuring a curated catalog of 1,390+ wallpapers, advanced search and filtering by device, color palette and resolution, an interactive mockup preview studio with live image editor, one-click custom resolution exports, Firebase Authentication, Cloud Firestore sync, and a role-gated admin dashboard.',
    highlights: [
      '1,390+ curated wallpapers with infinite scroll',
      'Interactive Desktop, Lock Screen & Home Screen preview studio',
      'Custom resolution export presets & streaming downloads',
      'Firebase Auth, Cloud Firestore sync & Admin portal',
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Firebase Auth', 'Cloud Firestore', 'Firebase Hosting'],
    githubUrl: 'https://github.com/pdaksh510-droid/UIwallpapers',
    liveUrl: 'https://uiwallpapers-app.web.app/',
    image: '/assets/images/project-uiwallpapers-hero.jpg',
    imageAlt: 'UIwallpapers platform featured artwork with geometric arch and mirror sphere over mountains',
    year: '2026',
    layout: 'wide',
    repoName: 'UIwallpapers',
    monogram: 'UIW',
  },
  {
    id: 'sahkaar-seva',
    index: '02',
    title: 'Sahkaar Seva',
    subtitle: 'Cooperative Gig Services Platform',
    category: 'Web Development',
    description:
      'A digital platform concept designed to connect skilled workers from labour cooperative federations and societies—electricians, plumbers, carpenters, painters, drivers, caregivers, and technicians—with households and institutions, focusing on fair wages, worker welfare, and AI-assisted demand forecasting.',
    highlights: [
      'Structured booking flow for household, community & agricultural services',
      'Built around fair-wage cooperative worker representation',
      'Integrates Gemini API for smart workflow assistance',
    ],
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Express', '@google/genai', 'Motion'],
    githubUrl: 'https://github.com/pdaksh510-droid/sahkaar-seva',
    year: '2026',
    layout: 'tall',
    repoName: 'sahkaar-seva',
    monogram: 'SS',
  },
  {
    id: 'shopnova',
    index: '03',
    title: 'SHOPNOVA',
    subtitle: 'Shopping Marketplace Prototype',
    category: 'Personal Experiments',
    description:
      'A full-featured online shopping marketplace prototype exploring product discovery, smart search, cart management, checkout flow, order tracking, and analytics views with Firebase backend rules and Recharts visualizations.',
    highlights: [
      'Curated storefront with search, cart, checkout & order tracking',
      'Admin analytics charts powered by Recharts',
      'Firestore security rules and client-server prototype structure',
    ],
    technologies: ['TypeScript', 'React', 'React Router', 'Firebase', 'Recharts', 'Tailwind CSS', 'Express'],
    githubUrl: 'https://github.com/pdaksh510-droid/ADD-TO-CART',
    year: '2026',
    layout: 'standard',
    repoName: 'ADD-TO-CART',
    monogram: 'SN',
  },
  {
    id: 'resume-builder',
    index: '04',
    title: 'Resume Builder',
    subtitle: 'Streamlined Career Document Tool',
    category: 'Personal Experiments',
    description:
      'A web application built to make creating and customizing ready-to-use resumes simpler—featuring structured editing, LinkedIn profile import support, tailored internship bullet enhancers, and a skills analyzer powered by TypeScript, React, and Gemini API integration.',
    highlights: [
      'Clean resume drafting, customization & export workflow',
      'Tailored internship bullet enhancer & skills analyzer',
      'Built with React, TypeScript, Express & Gemini API',
    ],
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Express', '@google/genai', 'Motion'],
    githubUrl: 'https://github.com/pdaksh510-droid/RESUME_BUILDER',
    year: '2026',
    layout: 'standard',
    repoName: 'RESUME_BUILDER',
    monogram: 'RB',
  },
];

/**
 * Smaller learning & practice repositories archived directly from GitHub.
 */
export const PRACTICE_REPOS: PracticeRepo[] = [
  {
    name: 'c-practice-set',
    description: 'C++ programming practice sets and foundational logic exercises.',
    url: 'https://github.com/pdaksh510-droid/c-practice-set',
    year: '2026',
    focus: 'Programming Practice',
  },
  {
    name: 'daksh-htmk',
    description: 'Early HTML markup sandbox created while learning web fundamentals.',
    url: 'https://github.com/pdaksh510-droid/daksh-htmk',
    year: '2025',
    focus: 'Web Fundamentals',
  },
];
