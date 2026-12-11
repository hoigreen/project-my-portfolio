import type { Localized, MaybeLocalized, Period } from './types';

export interface Education {
  school: Localized;
  degree: Localized;
  period: Period;
}

export interface Experience {
  company: Localized;
  position: string;
  period: Period;
}

export interface Honor {
  name: Localized;
  description: Localized;
  amount: Localized;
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
    school: {
      en: 'University of Information Technology (UIT)',
      vi: 'Trường Đại học Công nghệ Thông tin TPHCM (UIT)',
    },
    degree: {
      en: 'Master of Science in Information Technology',
      vi: 'Thạc sĩ Công nghệ Thông tin',
    },
    period: { from: '12/2024' },
  },
  {
    school: {
      en: 'University of Transports Ho Chi Minh City (UTH)',
      vi: 'Trường Đại học Giao Thông Vận Tải (UTH)',
    },
    degree: {
      en: 'Bachelor of Information Technology',
      vi: 'Chuyên ngành Công nghệ thông tin',
    },
    period: { from: '10/2020', to: '10/2024' },
  },
];

export const experience: Experience[] = [
  {
    company: { en: 'CODELIGHT LLC', vi: 'Công ty TNHH CODELIGHT' },
    position: 'Frontend Engineer',
    period: { from: '01/2024' },
  },
  {
    company: {
      en: 'NAISCORP Information Technology Service Joint Stock Company',
      vi: 'Công ty Cổ phần Giải pháp Công nghệ Thông Tin Naiscorp',
    },
    position: 'Fullstack Developer',
    period: { from: '07/2023', to: '12/2023' },
  },
];

export const honors: Honor[] = [
  {
    name: { en: 'Academic Incentive Scholarship', vi: 'Học bổng học tập kỳ năm học' },
    description: {
      en: 'Scholarship for students with high academic performance - UTH',
      vi: 'Học bổng học tập kỳ năm học - UTH',
    },
    amount: { en: '4/8 semester', vi: '4/8 học kỳ' },
  },
];

export const languages: MaybeLocalized[] = ['Certificate of English B1'];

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
