export interface ExternalLink {
  label: string;
  href: string;
}

/** Month/year period such as `12/2024`; `to` omitted means "present". */
export interface Period {
  from: string;
  to?: string;
}

export interface Author {
  name: string;
  /** Highlights the site owner in author lists. */
  self?: boolean;
  corresponding?: boolean;
}

export interface Publication {
  id: string;
  title: string;
  authors: Author[];
  venue: string;
  /** Short label shown next to the entry, e.g. `SIMC 2026`. */
  venueShort: string;
  year: number;
  type: 'conference' | 'journal' | 'preprint';
  /** Publication status, e.g. "Accepted for oral presentation". */
  status?: string;
  /** Extra line under the venue, e.g. where the proceedings will appear. */
  note?: string;
  abstract: string;
  keywords: string[];
  links: ExternalLink[];
  bibtex: string;
  /** Shown on the home page. */
  selected?: boolean;
}

export interface NewsItem {
  /** Display date, e.g. `Nov 2026`. */
  date: string;
  text: string;
  href?: string;
}

export interface EducationEntry {
  institution: string;
  location: string;
  degree: string;
  period: Period;
  details: string[];
}

export interface ExperienceEntry {
  organization: string;
  location: string;
  role: string;
  period: Period;
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  href?: string;
}
