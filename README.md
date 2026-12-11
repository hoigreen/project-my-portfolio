# HoiGreen's Portfolio

Personal portfolio of Truong Quoc Hoi, published as two sites from one Turborepo monorepo:

| Site        | Domain                    | App                 | Audience                               |
| ----------- | ------------------------- | ------------------- | -------------------------------------- |
| Research    | `research.hoigreen.cv`    | `apps/research`     | PhD admissions, academic collaborators |
| Engineering | `engineering.hoigreen.cv` | `apps/engineering`  | Recruiters and engineering teams       |

`hoigreen.cv` redirects to `research.hoigreen.cv` (configured in Vercel, not in code).

**Stack:** Turborepo · pnpm workspaces · Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Radix UI · Motion

> The previous Next.js 14 version is archived on the `archive/nextjs-14` branch.

## Getting started

Requires Node.js ≥ 20.9 and pnpm.

```bash
pnpm install
pnpm dev:research      # http://localhost:3000
pnpm dev:engineering   # http://localhost:3001
pnpm dev               # both at once
```

| Command          | What it does                                  |
| ---------------- | --------------------------------------------- |
| `pnpm dev`       | Start every app's dev server                  |
| `pnpm build`     | Production build of both apps                 |
| `pnpm lint`      | ESLint in every package                       |
| `pnpm typecheck` | TypeScript in every package (run `build` once first so Next.js generates `next-env.d.ts`) |

Run a command for one package with `pnpm --filter @hoigreen/research <script>`.

## Structure

```text
apps/
├── research/        # research.hoigreen.cv
└── engineering/     # engineering.hoigreen.cv
    ├── public/                  # Images, CV PDF (each app serves its own)
    └── src/
        ├── app/                 # Routes, layout, globals.css
        ├── components/home/     # Home page sections (site-specific)
        ├── components/projects/
        └── content/             # Site-specific data: site metadata, nav, about, roles, projects, profile
packages/
├── ui/              # @hoigreen/ui: primitives, header/footer/nav, CV viewer, contact form, shared theme (styles.css)
└── content/         # @hoigreen/content: personal details and social links shared by both sites
```

What goes where:

- **Shared by both sites** (fix once, both sites update): `packages/ui` and `packages/content`.
- **Different per site**: everything under `apps/<site>/`. The two apps started as identical copies; `apps/research` is meant to diverge (publications, research interests, academic CV).

Shared packages ship TypeScript source; each app compiles them through `transpilePackages` in `next.config.ts`. Import them as `@hoigreen/ui/components/ui/button`, `@hoigreen/ui/lib/utils`, `@hoigreen/content/person`.

## Editing content

Both sites: **site title and description** in `apps/<site>/src/content/site.ts`; **navigation** in `apps/<site>/src/content/navigation.ts` (add the page at `apps/<site>/src/app/<route>/page.tsx`).

Research site (`apps/research/src/content/`):

- **Name, headline, bio, research interests, email, profile links, photo**: `profile.ts`. Set `cvPdf` to show the "Download PDF" button on `/cv`.
- **Publications** (abstract, BibTeX, links; `selected: true` puts one on the home page): `publications.ts`.
- **News** (newest first): `news.ts`.
- **Thesis summary and research directions** (`/research`): `research.ts`.
- **Education, experience, skills, certifications, honors, languages** (`/cv`): `cv.ts`.

Engineering site:

- **Contact details, birthday, Formspree id**: `packages/content/src/person.ts`; **social links**: `packages/content/src/social.ts`.
- **Status, CV path, hero stats**: `apps/engineering/src/content/profile.ts`.
- **Projects, education, experience, skills, roles**: `apps/engineering/src/content/*.ts`.
- **CV**: replace `apps/engineering/public/cv/CV_TruongQuocHoi.pdf` (path set in `profile.ts`).

Shared styling:

- **Colour palette** (per site): the `:root` and `.dark` blocks in `apps/<site>/src/app/globals.css`. Each site must define every token listed at the top of `packages/ui/src/styles.css`, including `--surface` (footer, CTA, project cards) and `--header` (unscrolled header).
- **Typography, radius, container, shared utilities**: `packages/ui/src/styles.css`. The research site overrides the fonts (Inter, Source Serif 4) in its own `globals.css`.
- **Images with baked-in colours** (decorative shapes, backgrounds) live in each app's `public/`, so a site can recolour them independently.

## Deployment (Vercel)

One Vercel project per site, both connected to this repository with `master` as the production branch:

| Vercel project          | Root Directory     | Domains                                                                     |
| ----------------------- | ------------------ | --------------------------------------------------------------------------- |
| `portfolio-research`    | `apps/research`    | `research.hoigreen.cv`; `hoigreen.cv` and `www.hoigreen.cv` redirect (307) here |
| `portfolio-engineering` | `apps/engineering` | `engineering.hoigreen.cv`                                                   |

Every pull request gets a preview deployment per project, and a merge to `master` deploys both. With
"Skip deployments when there are no changes to the root directory or its dependencies" enabled, a project
is not rebuilt when a commit touches only the other app.

## Notes

- The contact form posts to Formspree (form id in `packages/content/src/person.ts`).
- `pdfjs-dist` is pinned in `packages/ui` to the exact version `react-pdf` depends on, because the PDF worker and the library must match. When upgrading `react-pdf`, update it to the version shown by `pnpm --filter @hoigreen/ui why pdfjs-dist`.
