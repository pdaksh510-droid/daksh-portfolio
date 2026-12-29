export interface AchievementPhoto {
  src: string;
  alt: string;
  caption: string;
  aspect?: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  category: 'Hackathon' | 'Developer Community';
  title: string;
  status: string;
  organization: string;
  dateLabel?: string;
  description: string;
  /** Optional authentic uploaded photographs; omitted gracefully when not supplied yet */
  photos: AchievementPhoto[];
  /** Editable drop-in path displayed subtly when no photos are attached yet */
  photoPlaceholderNote?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  completedDate: string;
  awardedTo: string;
  signatory: string;
  pdfUrl: string;
}

export interface DisciplineItem {
  id: string;
  number: string;
  name: string;
  focus: string;
  reflection: string;
  /** Optional uploaded photograph (e.g. '/assets/images/boxing.jpg') */
  image?: string;
  imageAlt?: string;
  dropInPath: string;
}

export const ACHIEVEMENTS_HEADING = 'MOMENTS THAT MOVED ME FORWARD.';

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sih',
    index: '01',
    category: 'Hackathon',
    title: 'Smart India Hackathon (SIH)',
    status: 'Qualifier',
    organization: 'National Innovation Initiative',
    // Date omitted intentionally until verified by user.
    description:
      'Qualified through the Smart India Hackathon stage—an experience centered on collaborative problem-solving, rapid ideation, and turning real-world problem statements into structured technical approaches.',
    photos: [],
  },
  {
    id: 'gcc-hackathon',
    index: '02',
    category: 'Hackathon',
    title: 'Google Cloud Community Hackathon',
    status: 'Participant',
    organization: 'Google Developer Groups Cloud · Udaipur',
    description:
      'Participated alongside fellow developers and students in Udaipur’s Google Cloud community ecosystem—learning from cloud sessions, collaborating with peers, and sharpening practical building instincts.',
    photos: [
      {
        src: '/assets/images/gdg-cloud-stage-2026.jpg',
        alt: 'Google Developer Groups Cloud Community Days 2026 Udaipur stage',
        caption: 'Cloud Community Days 2026 · Udaipur',
      },
      {
        src: '/assets/images/gdg-cloud-attendee-badges.jpg',
        alt: 'GDG Cloud Udaipur attendee badges held with peers',
        caption: 'Community passes & peers · GDG Cloud Udaipur',
      },
    ],
  },
  {
    id: 'devfest-udaipur',
    index: '03',
    category: 'Developer Community',
    title: 'DevFest Udaipur',
    status: 'Attendee',
    organization: 'Google Developer Group Udaipur',
    dateLabel: '26 December 2026',
    description:
      'Spent the day immersed in technical sessions, developer networking, and community learning at GDG Udaipur’s annual DevFest gathering.',
    photos: [
      {
        src: '/assets/images/daksh-devfest-backdrop.jpg',
        alt: 'Daksh Prajapati at the DevFest Udaipur backdrop',
        caption: 'GDG Udaipur · DevFest backdrop',
      },
      {
        src: '/assets/images/daksh-devfest-stage.jpg',
        alt: 'Daksh Prajapati standing beside the DevFest Udaipur stage sign',
        caption: 'Main stage · Make new friends',
      },
      {
        src: '/assets/images/devfest-udaipur-collage.jpg',
        alt: 'DevFest Udaipur 26 December 2026 event collage showing attendee badge for Daksh Prajapati',
        caption: '26 December 2026 · Badge & moments',
      },
    ],
  },
];

/**
 * Verified Completion Certificates supplied as PDFs by Daksh Prajapati.
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'aws-technical-essentials',
    title: 'AWS Technical Essentials',
    issuer: 'AWS Training & Certification',
    completedDate: 'June 06, 2026',
    awardedTo: 'Daksh Prajapati',
    signatory: 'Michelle Vaz · Director, AWS Training & Certification',
    pdfUrl: '/assets/certificates/aws-technical-essentials.pdf',
  },
  {
    id: 'aws-cloud-practitioner-essentials',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    completedDate: 'June 06, 2026',
    awardedTo: 'Daksh Prajapati',
    signatory: 'Michelle Vaz · Director, AWS Training & Certification',
    pdfUrl: '/assets/certificates/aws-cloud-practitioner-essentials.pdf',
  },
];

export const BEYOND_CODE_HEADING = "DISCIPLINE DOESN'T STOP AT CODE.";
export const BEYOND_CODE_DESCRIPTION =
  'Discipline, consistency and resilience are developed beyond the classroom. Martial arts have taught me the importance of focus, patience and continuous improvement.';

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'boxing',
    number: '01',
    name: 'Boxing',
    focus: 'Composure & Timing',
    reflection:
      'Staying calm under pressure, trusting footwork, and respecting every round of deliberate repetition.',
    dropInPath: 'public/assets/images/boxing.jpg',
  },
  {
    id: 'karate',
    number: '02',
    name: 'Karate',
    focus: 'Precision & Respect',
    reflection:
      'Mastering fundamentals before complexity—sharpening posture, balance, and quiet mental focus.',
    dropInPath: 'public/assets/images/karate.jpg',
  },
  {
    id: 'wushu',
    number: '03',
    name: 'Wushu',
    focus: 'Agility & Expression',
    reflection:
      'Blending athletic discipline with fluid movement—mirroring how creativity and structure work together in code.',
    dropInPath: 'public/assets/images/wushu.jpg',
  },
];
