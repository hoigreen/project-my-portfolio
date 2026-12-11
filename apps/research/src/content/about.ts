import type { Period } from './types';

export interface Education {
  school: string;
  degree: string;
  period: Period;
}

export interface Experience {
  company: string;
  position: string;
  period: Period;
}

export interface Honor {
  name: string;
  description: string;
  amount: string;
}

export interface Certification {
  name: string;
  year: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const education: Education[] = [
  {
    school: 'University of Information Technology (UIT)',
    degree: 'Master of Science in Information Technology',
    period: { from: '12/2024' },
  },
  {
    school: 'University of Transports Ho Chi Minh City (UTH)',
    degree: 'Bachelor of Information Technology',
    period: { from: '10/2020', to: '10/2024' },
  },
];

export const experience: Experience[] = [
  {
    company: 'CODELIGHT LLC',
    position: 'Frontend Engineer',
    period: { from: '01/2024' },
  },
  {
    company: 'NAISCORP Information Technology Service Joint Stock Company',
    position: 'Fullstack Developer',
    period: { from: '07/2023', to: '12/2023' },
  },
];

export const honors: Honor[] = [
  {
    name: 'Academic Incentive Scholarship',
    description: 'Scholarship for students with high academic performance - UTH',
    amount: '4/8 semester',
  },
];

export const languages: string[] = ['Certificate of English B1'];

export const certifications: Certification[] = [
  { name: 'Javascript DSA (freecodecamp.org)', year: '2022' },
  { name: 'HTML, CSS, Javascript. (F8 - fullstack.edu.vn)', year: '2021' },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Front-end',
    items: [
      'HTML',
      'CSS / SCSS / TailwindCSS',
      'ReactJS',
      'NextJS',
      'Zustand',
      'React Query',
      'GraphQL',
      'SASS',
      'Shadcn/ui',
      'WebSocket',
    ],
  },
  { title: 'Back-end', items: ['NodeJS', 'ExpressJS', 'Socket.IO', 'RESTful API', 'GraphQL'] },
  { title: 'Programming Languages', items: ['Typescript', 'Javascript', 'C++'] },
  { title: 'Databases', items: ['MongoDB', 'MySQL', 'MS SQL Server'] },
  { title: 'Authentication & Security', items: ['Single Sign-On (SSO)', 'JSON Web Token (JWT)'] },
  { title: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Cloud Computing', 'Novu', 'Linux', 'Nginx'] },
  { title: 'Source controls', items: ['Git', 'GitHub', 'Gitlab', 'BitBucket'] },
  {
    title: 'Methodologies',
    items: ['Science Research Method', 'Critical Thinking', 'Agile', 'Scrum', 'Kanban', 'Waterfall'],
  },
];
