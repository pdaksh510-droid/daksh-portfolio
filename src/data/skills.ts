export type SkillStage = 'Hands-on' | 'Learning' | 'Core Trait';

export interface SkillItem {
  name: string;
  stage: SkillStage;
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export const SKILLS_HEADING = 'TOOLS, TECHNOLOGY & CURIOSITY.';

/**
 * Editable skill ledger — deliberately free of fake proficiency percentages.
 * Clearly distinguishes hands-on fundamentals from active learning areas and personal traits.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    number: '01',
    title: 'Programming',
    subtitle: 'Foundational languages and algorithmic problem solving.',
    items: [
      { name: 'Python', stage: 'Learning' },
      { name: 'C Programming', stage: 'Hands-on' },
      { name: 'JavaScript Fundamentals', stage: 'Hands-on' },
      { name: 'Programming Logic', stage: 'Hands-on' },
      { name: 'Problem Solving', stage: 'Hands-on' },
    ],
  },
  {
    id: 'ai-ds',
    number: '02',
    title: 'AI & Data Science',
    subtitle: 'Primary areas of curiosity and ongoing academic exploration.',
    items: [
      { name: 'Artificial Intelligence Fundamentals', stage: 'Learning' },
      { name: 'Machine Learning Fundamentals', stage: 'Learning' },
      { name: 'Data Analysis', stage: 'Learning' },
      { name: 'NumPy', stage: 'Learning' },
      { name: 'Pandas', stage: 'Learning' },
      { name: 'Data Visualization', stage: 'Learning' },
    ],
  },
  {
    id: 'frontend',
    number: '03',
    title: 'Frontend Development',
    subtitle: 'Crafting responsive, thoughtful interfaces for the web.',
    items: [
      { name: 'HTML5', stage: 'Hands-on' },
      { name: 'CSS3', stage: 'Hands-on' },
      { name: 'JavaScript', stage: 'Hands-on' },
      { name: 'Responsive Web Design', stage: 'Hands-on' },
      { name: 'UI/UX Fundamentals', stage: 'Learning' },
    ],
  },
  {
    id: 'tools',
    number: '04',
    title: 'Tools & Workflow',
    subtitle: 'Everyday development, version control, and experimentation stack.',
    items: [
      { name: 'Git', stage: 'Hands-on' },
      { name: 'GitHub', stage: 'Hands-on' },
      { name: 'Visual Studio Code', stage: 'Hands-on' },
      { name: 'Google Colab', stage: 'Learning' },
      { name: 'Jupyter Notebook', stage: 'Learning' },
    ],
  },
  {
    id: 'professional',
    number: '05',
    title: 'Professional Skills',
    subtitle: 'Mindset shaped by teamwork, hackathons, and martial arts.',
    items: [
      { name: 'Leadership', stage: 'Core Trait' },
      { name: 'Team Collaboration', stage: 'Core Trait' },
      { name: 'Communication', stage: 'Core Trait' },
      { name: 'Creative Thinking', stage: 'Core Trait' },
      { name: 'Adaptability', stage: 'Core Trait' },
      { name: 'Time Management', stage: 'Core Trait' },
      { name: 'Continuous Learning', stage: 'Core Trait' },
    ],
  },
];
