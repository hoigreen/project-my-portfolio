/** Personal details shared by every site in the monorepo. Site-specific fields live in each app's `content/profile.ts`. */
export const person = {
  name: 'Truong Quoc Hoi',
  email: 'hoi.truongquoc107@gmail.com',
  phone: '+84 343 694 755',
  phoneDisplay: '(+84) 343 694 755',
  birthday: '10/07/2002',
  location: 'HCMC, Vietnam',
  /** Formspree form id used by the contact form. */
  formspreeId: 'mkndnepw',
} as const;
