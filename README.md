# EDIFX Studios website

The website for **MR. Edifx Studios**, a video production studio that makes real estate, vehicle and marketing films.

**Live site:** [mredifx.com](https://www.mredifx.com)

## Features

- Cinematic, layered parallax hero and scroll-based storytelling
- Pinned horizontal portfolio with accessible video dialogs
- Service pages generated from content data (`/services/[slug]`)
- Portfolio and blog sections
- SEO: per-page metadata, sitemap and robots rules controlled by environment
- Optimised media loading, self-hosted fonts and reduced-motion support
- Fully responsive; content stays readable without JavaScript

## Tech stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · deployed on Vercel

## Run locally

Requires Node.js 20.9 or later.

```sh
npm ci
cp .env.example .env.local   # then fill in your values
npm run dev                  # http://localhost:3000
```

Other scripts:

```sh
npm run typecheck   # TypeScript check
npm run build       # production build
npm start           # serve the production build
```

## Project structure

| Path | Contents |
| --- | --- |
| `app/` | Routes, layouts and global styles |
| `components/` | Branding, layout, motion and section components |
| `lib/` | Site content, services, blog data and SEO helpers |
| `public/` | Brand assets, fonts, images and videos |
| `docs/` | Launch and development notes |

Content is edited in `lib/content.ts`, `lib/expertise.ts` and `lib/site-config.ts`.
See [`docs/DEVELOPMENT-NOTES.md`](docs/DEVELOPMENT-NOTES.md) for detailed configuration and asset notes.

## Author

Built by [Mahenthiran Sharupan](https://github.com/Sharupan-M).
