import type { Localized } from './types';

export const profile = {
  email: 'hoi.truongquoc107@gmail.com',
  phone: '+84 343 694 755',
  phoneDisplay: '(+84) 343 694 755',
  birthday: '10/07/2002',
  location: {
    en: 'HCMC, Vietnam',
    vi: 'Quận 12, TPHCM, Việt Nam',
  } satisfies Localized,
  status: {
    en: 'Student at University of Information Technology (UIT)',
    vi: 'Trường Đại học Công nghệ Thông tin TPHCM (UIT)',
  } satisfies Localized,
  cvPath: '/cv/CV_TruongQuocHoi.pdf',
  stats: {
    experienceYears: 2,
    projects: 4,
  },
  /** Formspree form id used by the contact form. */
  formspreeId: 'mkndnepw',
} as const;
