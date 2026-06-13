# DevHouse Technologies — Marketing Site

Astro + React + Tailwind CSS v4 marketing site for DevHouse Technologies,
a white-label web development partner for US marketing agencies.

## Stack

- Astro (v6, static output / SSG)
- React (for the three interactive islands: mobile nav, FAQ accordion, contact form)
- Tailwind CSS v4 (via `@tailwindcss/vite`, configured with brand tokens in `src/styles/global.css`)
- TypeScript (strict)
- `@astrojs/sitemap` for automatic sitemap generation

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to /dist
npm run preview  # preview the production build
```

## Project structure

```
src/
  components/
    layout/   Header, Footer, Container, Section, MobileNav (React)
    ui/       Button, Card, Badge, Input, Select, Textarea, Accordion (React)
    blocks/   Hero, LogoStrip, ServiceCard, CaseStudyCard, ProcessStep,
              PricingTable, FAQ, CTABanner, ProblemCard, ContactForm (React)
    seo/      SEOHead, JsonLd
  content/    Typed copy files - services.ts, caseStudies.ts, pricing.ts,
              faq.ts, process.ts, site.ts
  layouts/    BaseLayout.astro
  pages/      index, services, work, process, pricing, contact, privacy,
              blog/index, 404
```

## Editing copy

All page copy lives in `src/content/*.ts`. Components only receive props
and never contain copy directly. To update text:

- Services -> `src/content/services.ts`
- Case studies (/work) -> `src/content/caseStudies.ts`
- Pricing tiers and monthly plans -> `src/content/pricing.ts`
- FAQ (homepage) -> `src/content/faq.ts`
- Process steps and detail sections -> `src/content/process.ts`
- Site-wide nav, footer links, email, social -> `src/content/site.ts`

### Placeholders to replace before launch

- `[PRICE]` - appears in `src/content/pricing.ts` and on the homepage pricing
  teaser (`src/pages/index.astro`). Search the codebase for `[PRICE]` to find
  every instance.
- `[DATE]` - last-updated date on `/privacy`.
- Calendar embed - `src/pages/contact.astro` has a placeholder block; replace
  it with your scheduling tool's embed (Cal.com, Calendly, etc.).
- Contact form handler - `src/components/blocks/ContactForm.tsx` currently
  simulates a submission client-side. Wire the `handleSubmit` function up to
  a real endpoint (Formspree, Resend, a Vercel serverless function, etc.).

## Fonts

Body font (DM Sans) is self-hosted via `@fontsource/dm-sans` and already
works out of the box.

Biennale Bold (display font, used for all headlines) is a licensed font and
is not included in this repo. To enable it:

1. Obtain `Biennale-Bold.woff2` and `Biennale-Bold.woff` under a valid license.
2. Place them at:
   - `public/fonts/biennale-bold.woff2`
   - `public/fonts/biennale-bold.woff`
3. No code changes needed - `src/styles/global.css` already declares the
   `@font-face` and `font-display: swap`, and `BaseLayout.astro` preloads the
   woff2 file.

Until the files are added, headlines fall back to a bold system sans-serif
stack, so the build works fine without them.

## Brand tokens

All brand colors, fonts, and the container breakpoint are defined as Tailwind
v4 `@theme` tokens in `src/styles/global.css`:

| Token | Value | Tailwind class |
| --- | --- | --- |
| Background | #0c0d0f | bg-bg |
| Card background | #131416 | bg-card |
| Off-white text | #EDEAE4 | text-offwhite |
| Silver | #8A8C92 | text-silver |
| Light silver | #C4C6CC | text-silver-light |
| Muted | #454850 | text-muted |
| Border | #1e2023 | border-border |
| Display font | Biennale (fallback: system bold sans) | font-display |
| Body font | DM Sans | font-body |

Do not introduce new colors outside this palette - the locked brand system is
intentional.

## SEO

- Every page has a unique title and meta description, set via `SEOHead.astro`
  (used inside `BaseLayout.astro`).
- JSON-LD: `Organization` schema is injected sitewide via `BaseLayout.astro`.
  `Service` schema is added per-service on `/services` and per-tier/plan on
  `/pricing`. `FAQPage` schema is added on the homepage.
- `sitemap-index.xml` is generated automatically at build time by
  `@astrojs/sitemap`. Update the `site` URL in `astro.config.mjs` if the
  production domain changes.
- `public/robots.txt` points to the generated sitemap.
- Images should use Astro's `<Image />` component (`astro:assets`) once real
  photography/illustrations are added - none of the current placeholder
  content uses raster images, so none are wired up yet.

## Accessibility

- All interactive elements (accordion, mobile nav, form controls, links) have
  visible focus states via the global `:focus-visible` style.
- The accordion and mobile nav use `aria-expanded` / `aria-controls` and
  proper landmark roles.
- The silver-on-dark palette (text-silver / text-silver-light on bg-bg /
  bg-card) was chosen to meet WCAG AA for body text - if you introduce new
  color combinations, check contrast before shipping.

## Deployment

Built for static hosting on Vercel:

1. Push to a Git repo and import the project in Vercel.
2. Framework preset: Astro (Vercel auto-detects `astro build` -> `dist/`).
3. No environment variables are required unless you wire up the contact form
   to a serverless function or third-party API - add those as needed.
