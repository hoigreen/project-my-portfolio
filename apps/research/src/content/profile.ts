import { person } from '@hoigreen/content/person';

export const profile = {
  ...person,
  status: 'Student at University of Information Technology (UIT)',
  cvPath: '/cv/CV_TruongQuocHoi.pdf',
  stats: {
    experienceYears: 2,
    projects: 4,
  },
} as const;
