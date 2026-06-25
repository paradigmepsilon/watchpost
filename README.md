# Watchpost Supportive Housing — Marketing Site

Public brochure / credibility website for **Watchpost Supportive Housing, LLC**, a
veteran-led supportive-housing services firm serving the Atlanta metropolitan area and
the State of Georgia.

This is a static marketing site only — **no login, no database, no payments**. Its job is
simple: when a VA program officer, public housing authority, veteran service organization,
or grant reviewer researches the firm, they find a professional, mission-driven, credible
provider.

---

## Stack

- **[Astro](https://astro.build/)** (static output, zero JavaScript by default)
- **[Tailwind CSS v4](https://tailwindcss.com/)** via the `@tailwindcss/vite` plugin
- **`@astrojs/sitemap`** for `sitemap.xml`
- **Self-hosted fonts** (`@fontsource`): Fraunces (display serif), Source Sans 3 (body),
  IBM Plex Mono (codes). No third-party font CDN.
- Node 20+ / npm

Design language is documented in [`DESIGN.md`](./DESIGN.md): warm, grounded, dignified —
"a place to land."

## Develop

```bash
npm install
npm run dev        # local dev server (http://localhost:4321)
npm run build      # static build to ./dist
npm run preview    # serve the built ./dist locally
npm run check      # Astro + TypeScript type check
```

## Host

**Deploy target: Vercel (static).** `vercel.json` sets `framework: astro` plus baseline
security headers. Vercel auto-detects the build (`astro build`) and output (`dist`).

To deploy: connect the repository in Vercel (or `vercel` / `vercel --prod` via CLI). No
environment variables are required for a default build.

> The site is host-agnostic static output, so Netlify or Cloudflare Pages also work with no
> code changes — only the deploy config differs.

---

## Single source of truth: `src/config/company.ts`

**All company facts live in one file.** Pages and components never hardcode company data —
they read from `company`, `programs`, `differentiators`, `nav`, and `seo` exported here.
Update a fact once and the whole site follows.

### Populating the PENDING fields

Several fields ship as `PENDING` because the values aren't established yet. **A literal
`"PENDING"` is never shown to a visitor** — the helpers in `company.ts` handle it:

- `orRequest(value)` → returns the value, or `"Available upon request"` when pending.
  Used for contact-style fields (email, phone, headquarters).
- `isPending(value)` → guard that **hides a row entirely** when pending. Used for federal
  identifiers (UEI, CAGE) where a blank official code would read as unfinished.

To go live with real data, open `src/config/company.ts` and replace the `PENDING`
placeholders:

| Field          | Where it shows                          | Replace `PENDING` with…              |
| -------------- | --------------------------------------- | ------------------------------------ |
| `email`        | Footer, Contact page, contact form      | The monitored WSH inbox address      |
| `phone`        | Footer, Contact page                    | Direct phone number                  |
| `headquarters` | Footer, Contact page                    | Office address (once confirmed)      |
| `uei`          | Corporate Data table (row appears once set) | UEI from SAM.gov                 |
| `cageCode`     | Corporate Data table (row appears once set) | CAGE code from SAM.gov           |

Also review, as standing changes:

- `certifications[]` — update each `status` string as applications are awarded
  (e.g. `"Application in process"` → `"Active"`).
- `principal.facts[]` — move credentials from "in progress" to conferred as they complete.
- `SITE_URL` (in `company.ts`) **and** `site` (in `astro.config.mjs`) **and** the `Sitemap:`
  line in `public/robots.txt` — keep all three pointed at the live domain.

---

## Contact form

The partner-inquiry form (`src/components/ContactForm.astro`) currently uses a **`mailto:`
action**: on submit it composes an email to the firm's address (from `company.email`). No
third-party account is wired yet, and **the site stores no submissions or PII** anywhere.

> If `company.email` is still `PENDING`, the form shows a graceful message directing
> visitors to the contact details on the page. Set `email` to enable mailto submission.

### Wiring a dedicated form backend later (recommended for production)

When you want true form submissions (no email client required), create a **dedicated,
isolated account** for this site — its own account, not shared with any other property —
with a static-form provider such as **[Web3Forms](https://web3forms.com/)** or
**[Formspree](https://formspree.io/)**. Then:

1. Create the endpoint/access key under a WSH-only inbox.
2. Add it to the environment: copy `.env.example` to `.env` and set
   `PUBLIC_FORM_ENDPOINT=` to the provider's POST URL.
3. That's it. `ContactForm.astro` reads `FORM_ENDPOINT` from `company.ts` (which reads the
   env var); when set, the form **POSTs** to that endpoint instead of using `mailto`, and
   redirects to `/thank-you` on success. The honeypot field (`botcheck`) is already in place
   for spam filtering.

No other code changes are required to switch from `mailto` to a hosted backend.

---

## Imagery

The site uses real photography stored in `public/images/`, served via the `Picture.astro`
component (WebP with a JPG fallback, fixed dimensions to avoid layout shift). All imagery is
warm, dignified, and on-palette — homes, doorways, calm residential settings, and people
shown with respect.

| File (`public/images/`)         | Used on              | Subject                                                            |
| ------------------------------- | -------------------- | ----------------------------------------------------------------- |
| `home-hero.{webp,jpg}`          | Home hero            | A veteran welcomed at a front door and handed keys, golden hour    |
| `mission.{webp,jpg}`            | Home → Our purpose   | A veteran in conversation with a social worker in a sunlit room    |
| `neighborhood.{webp,jpg}`       | Differentiators      | A quiet tree-lined street of tidy homes, Atlanta-metro feel        |
| `founder-della.{webp,jpg}`      | About → principal    | Professional portrait of the founder, Della Henry                 |
| `og-default.png`                | Social share card    | Regenerate from `og-default.svg` if branding changes (see below). |

To replace any photo: drop a new `name.webp` + `name.jpg` (same base name, same aspect ratio)
into `public/images/`, or point the `<Picture name="…" />` usage at a new base name and update
its `alt`, `width`, and `height`. `ImagePanel.astro` remains available as a CSS-only fallback
panel if a photo is ever removed.

### Regenerating social / icon images

`public/og-default.png`, `apple-touch-icon.png`, and `favicon-32.png` are rasterized from
the SVG sources in `public/`. To regenerate after editing the SVGs:

```bash
node --input-type=module -e '
import sharp from "sharp"; import { readFileSync } from "node:fs";
await sharp(readFileSync("public/og-default.svg"), { density: 200 }).resize(1200,630).png().toFile("public/og-default.png");
await sharp(readFileSync("public/favicon.svg"), { density: 300 }).resize(180,180).png().toFile("public/apple-touch-icon.png");
await sharp(readFileSync("public/favicon.svg"), { density: 300 }).resize(32,32).png().toFile("public/favicon-32.png");
'
```

(`sharp` is already available as an Astro dependency.)

---

## Project structure

```
watchpost/
├── astro.config.mjs        # site URL, static output, sitemap, tailwind v4 plugin
├── vercel.json             # framework: astro + security headers
├── DESIGN.md               # design system (palette, type, components, anti-patterns)
├── public/
│   ├── robots.txt          # Allow all + sitemap reference
│   ├── favicon.svg / favicon-32.png / apple-touch-icon.png
│   └── og-default.svg → og-default.png   # social share card
└── src/
    ├── config/company.ts   # ← single source of truth (facts, helpers, nav, seo, content)
    ├── styles/global.css    # Tailwind import + @theme design tokens
    ├── layouts/Layout.astro # head/meta/OG/canonical/skip-link + header + footer
    ├── components/          # Header, Footer, Section, Button, Card, Eyebrow,
    │                        # ProgramBlock, CertTable, CorporateDataTable, ContactForm, …
    └── pages/               # index, services, differentiators, about, corporate-data,
                             # contact, thank-you
```

---

## Editorial & accuracy guardrails

This site is written for an audience that values both mission credibility **and**
operational honesty. When editing content:

- **State the firm's stage plainly.** It is a new entity; do not imply a history of program
  operations or a count of veterans served.
- **No fabricated numbers.** No veterans-served counts, units-managed figures, dollar
  amounts, or performance statistics. The only figures present are real external program
  facts (e.g., the VA's published Grant and Per Diem model) and the company's own
  identifiers (NAICS, year).
- **Certifications are shown at true status.** Items in application are labeled in
  application — never as awarded or active.
- **No claimed active contracts.** Positioning is presented as positioning.

A future, optional contact-submission **count** rollup to an internal operations system is
noted as a `TODO` comment in `ContactForm.astro`. It is **not implemented**; if ever added
it would transmit a count + timestamp only — never any PII — and run server/edge-side.
