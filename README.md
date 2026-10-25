# EDIFX Visual Production

A cinematic, responsive Next.js App Router website built with TypeScript and Tailwind CSS. All source and assets are in this folder.

## Run locally

Requires Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The handoff production preview runs at http://localhost:3001 while its server remains running.

```sh
npm run build
npm start
```

`npm run typecheck` checks TypeScript. Production builds use the default Next.js image optimizer; deploy with a Node-compatible Next.js host rather than treating this as a static HTML export.

## Content and configuration

- `lib/content.ts`: services, concepts, process and pricing.
- `lib/site-config.ts`: central branding, verified contacts and video configuration.
- `app/globals.css`: responsive visual styling and reduced-motion rules.
- `components/`: reusable branding, navigation, native accessible video dialogs, carousel and entrance animations.
- `public/fonts/`: self-hosted Montserrat 400/500/600/700 for the supplied board’s geometric text style, with font license. Earlier font assets remain available.
- `public/images/`: locally stored concept photography, served through `next/image`.

Copy `.env.example` to `.env.local`, add your verified email and WhatsApp number (international digits), and rebuild. Empty contact values intentionally render disabled buttons and a clear notice; no fake submissions or invented destinations are used.

Set `NEXT_PUBLIC_SITE_URL` to the verified production origin. Set `SITE_INDEXABLE=true` only in production. Previews default to `noindex, nofollow`, disallow crawling, and have an empty sitemap; Vercel preview deployments remain noindex even if the flag is set. Production canonical and sitemap URLs are derived from this single domain variable. Rebuild after changing these settings.

## Assets still needed

1. The supplied identity board is preserved at `public/brand/identity-board.png`. Header/footer logos use `public/brand/edifx-logo.svg`, a clean transparent vector interpretation of the supplied angular lettering, with a live descriptor. The contact symbol still displays the board artwork. The vector removes the previous black rectangular crop; it is not an exact pixel extraction. The original board does not name its font; Montserrat is a visual match for editable website text, not a verified identification of the original typeface.
2. Desktop/mobile reference screenshots. The reference URL displayed a ChatGPT login gate. This implementation follows the written brief; an exact visual reproduction has not been verified.
3. Approved property photography and five project videos. All reel entries are visibly marked **concepts**. Several concept thumbnails reuse the same photos and do not represent delivered EDIFX projects. Add direct video URLs/paths to `reels[].video`; native dialogs then render video controls with no autoplay or preload.
4. Showreel: set `site.showreel` to an approved direct video URL or local `/videos/` path.
5. Verified contact email, WhatsApp number and production domain.
6. Approved social-sharing image. Image metadata is deliberately omitted until one is supplied.

Concept photography source URLs:
- https://images.unsplash.com/photo-1613977257363-707ba9348227
- https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- https://images.unsplash.com/photo-1613490493576-7fde63acd811

Replace concept assets with your approved production media before launch.

## Verification

See `reports/QA.md` and the actual Lighthouse HTML/JSON reports in `reports/`. The site includes all meaningful content in initial server-rendered HTML. Without JavaScript, navigation and content remain available; a noscript notice explains the unavailable films and enhancement controls are hidden.

## Expertise portfolio pages

All six homepage service cards open `/services/[slug]`. Edit service copy, images, creative-direction examples and specialist points in `lib/expertise.ts`. Supply approved direct video URLs in `projectVideos`, keyed as `service-slug/Project Title`. Until supplied, every example is labeled as a concept and its dialog clearly explains that a film is unavailable. Header links return to the corresponding homepage sections. Service routes have individual metadata and are included in the production sitemap when indexing is enabled.

Additional concept photography: Unsplash images `photo-1492691527719-9d1e07e534b4`, `photo-1478737270239-2f02b77fc618`, `photo-1492684223066-81342ee5ff30`, `photo-1505740420928-5e560c06d30e`, `photo-1634017839464-5c339ebe3cb4`. These are illustrative images, not client work.

### Unified portfolio and hero video
All collections now live at `/portfolio`, with category anchors matching the existing expertise slugs. Legacy `/services/<slug>` URLs redirect to those anchors; there are no separate service pages. Our Work links open the unified page.

Set `NEXT_PUBLIC_SHOWREEL_URL` to a direct video URL or `/videos/showreel.mp4` and put that file in `public/videos`. Rebuild after configuration changes. The hero plays muted and loops; reduced-motion/data-saving visitors get a manual play control. Missing or failed media retains the villa image. For mobile, use a compressed H.264 MP4 with web-optimized/fast-start metadata and no audio track where possible.

Portfolio video URLs remain configured in `projectVideos` in `lib/expertise.ts` (existing real estate `reels.video` values also work). Each configured film plays inline with native accessible controls, a poster, and no preload. Missing films remain labeled concepts, with no fake play buttons.
