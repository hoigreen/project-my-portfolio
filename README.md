# HoiGreen's Portfolio

Personal portfolio of Truong Quoc Hoi.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Radix UI · Motion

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
│   ├── layout.tsx             # <html>, fonts, providers, header/footer, metadata
│   ├── template.tsx           # Page fade-in on navigation
│   ├── page.tsx               # Home
│   ├── projects/  my-cv/  contact/
│   └── not-found.tsx          # 404
├── components/
│   ├── layout/                # Header, nav, mobile nav, theme toggle, footer
│   ├── home/                  # Home page sections
│   ├── projects/  contact/  cv/
│   ├── shared/                # Small reusable pieces (social links, count-up, portrait)
│   └── ui/                    # shadcn-style primitives on top of Radix
└── content/                   # All portfolio data (site metadata, profile, about, roles, projects, social, nav)
```

## Editing content

- **Site title and description** (browser tab, search results): `src/content/site.ts`.
- **Portfolio data** (projects, education, experience, skills, roles, contact details): `src/content/*.ts`.
- **Section headings, buttons and labels**: written directly in the components under `src/components/` and the pages under `src/app/`.
- **Featured projects** on the home page: set `featured: true` on a project in `src/content/projects.ts`.
- **CV**: replace `public/cv/CV_TruongQuocHoi.pdf` (path set in `src/content/profile.ts`).
- **Adding a page**: create `src/app/<route>/page.tsx` and add it to `src/content/navigation.ts`.

## Notes

- The contact form posts to Formspree (form id in `src/content/profile.ts`).
- `pdfjs-dist` is pinned to the exact version `react-pdf` depends on, because the PDF worker and the library must match. When upgrading `react-pdf`, update it to the version shown by `pnpm why pdfjs-dist`.
