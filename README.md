# HoiGreen's Portfolio

Personal portfolio of Truong Quoc Hoi, available in English and Vietnamese.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · next-intl · Radix UI · Motion

> The previous Next.js 14 version is archived on the `archive/nextjs-14` branch.

## Getting started

Requires Node.js ≥ 20.9 and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:3000 → redirects to /en
```

| Command          | What it does                     |
| ---------------- | -------------------------------- |
| `pnpm dev`       | Start the dev server (Turbopack) |
| `pnpm build`     | Production build                 |
| `pnpm start`     | Serve the production build       |
| `pnpm lint`      | ESLint (flat config)             |
| `pnpm typecheck` | TypeScript, no emit              |

## Project structure

```
src/
├── app/
│   ├── globals.css            # Tailwind v4 theme (colours, container, typography)
│   └── [locale]/              # Every route is prefixed with /en or /vi
│       ├── layout.tsx         # <html>, fonts, providers, header/footer, metadata
│       ├── template.tsx       # Page fade-in on navigation
│       ├── page.tsx           # Home
│       ├── projects/  my-cv/  contact/
│       └── not-found.tsx      # Localized 404 (with [...rest] catch-all)
├── components/
│   ├── layout/                # Header, nav, mobile nav, locale switcher, theme toggle, footer
│   ├── home/                  # Home page sections
│   ├── projects/  contact/  cv/
│   ├── shared/                # Small reusable pieces (social links, count-up, portrait)
│   └── ui/                    # shadcn-style primitives on top of Radix
├── content/                   # All portfolio data (profile, about, roles, projects, social, nav)
├── i18n/                      # next-intl routing, request config and typed navigation
├── messages/                  # UI strings: en.json, vi.json
└── proxy.ts                   # Locale detection and redirects (Next 16's replacement for middleware)
```

## Editing content

- **UI text** (headings, buttons, labels): `src/messages/en.json` and `src/messages/vi.json`. Both files must have the same keys; `en.json` is the source of the TypeScript types, so a missing or misspelt key fails the type check.
- **Portfolio data** (projects, education, experience, skills, roles, contact details): `src/content/*.ts`. Fields that differ by language are written as `{ en: '…', vi: '…' }`; everything else (images, links, dates, categories) is written once.
- **Featured projects** on the home page: set `featured: true` on a project in `src/content/projects.ts`.
- **CV**: replace `public/cv/CV_TruongQuocHoi.pdf` (path set in `src/content/profile.ts`).
- **Adding a page**: create `src/app/[locale]/<route>/page.tsx` and add it to `src/content/navigation.ts` plus a `nav.<key>` label in both message files.

## Notes

- The contact form posts to Formspree (form id in `src/content/profile.ts`).
- `pdfjs-dist` is pinned to the exact version `react-pdf` depends on, because the PDF worker and the library must match. When upgrading `react-pdf`, update it to the version shown by `pnpm why pdfjs-dist`.
