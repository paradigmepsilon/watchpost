# Design System: Watchpost Supportive Housing

*A standalone design language for an independent veterans supportive-housing firm.
This document is the single source of truth for the look and feel of the WSH
marketing site. It shares nothing — no tokens, fonts, components, or palette — with
any other property. Diverge deliberately.*

---

## 1. Visual Theme & Atmosphere

Warm, grounded, and quietly confident — the feeling of a well-kept home on a calm
street in late-afternoon light. Not clinical, not corporate-tech, not military-hard.
The atmosphere says **care + stability + safety**: "a place to land." Generous
whitespace, soft earthen surfaces, and a steady editorial rhythm convey competence
without coldness. This is an institution you'd trust with people, not just paperwork.

- **Density:** 4 / 10 — Daily-app balanced, leaning airy. Room to breathe; nothing crammed.
- **Variance:** 5 / 10 — Offset and asymmetric. Hero is split/left-aligned, never centered-generic.
- **Motion:** 3 / 10 — Static-restrained, with a few gentle spring reveals. Dignified, never flashy.

The tone target for this audience (VA program officers, PHAs, VSO partners, grant
reviewers) is **mission credibility + operational competence, together**. Warmth earns
the read; precision earns the trust.

---

## 2. Color Palette & Roles

Earthy green foundation with a muted harvest-gold accent. Warm sand neutrals.
A single restrained gold accent (saturation < 80%). No navy-dominant
defense-contractor look; no neon; no purple/blue tech glow.

- **Warm Sand** (#F7F5F0) — Primary background / canvas. Soft, paper-like warmth.
- **Pure Linen** (#FFFFFF) — Card and container fill where elevation is earned.
- **Deep Pine Ink** (#22302A) — Primary text. Near-black with a green cast; never pure #000.
- **Forest** (#3A5A40) — Primary brand color. Headings accents, primary CTA fill, active states.
- **Moss Deep** (#2C4632) — Hover/pressed state for Forest; footer ground.
- **Harvest Gold** (#B08A2E) — Single accent. Thin rules, eyebrow labels, focus underlines, icon ticks. Used sparingly, like a seal — never as a large fill.
- **Stone Steel** (#5B665E) — Secondary text, metadata, captions. Muted, warm gray-green.
- **Whisper Border** (rgba(34,48,42,0.10)) — 1px structural lines, table dividers, card edges.
- **Sage Wash** (#EAEDE6) — Subtle section banding / alternating block background.

**Contrast (WCAG AA verified intent):** Deep Pine Ink on Warm Sand ≈ 12:1. Forest on
Warm Sand ≈ 6:1 (AA for normal text). Harvest Gold is **decorative only** — never used
for body text on light backgrounds (insufficient contrast); when gold sits on Forest as
a label it must be tested or paired with weight/size to read as accent, not content.
Stone Steel on Warm Sand ≈ 4.7:1 (AA for normal text).

**Banned here:** navy (#1B33xx) as a dominant surface; pure black; neon/oversaturated
accents; purple or electric-blue tech gradients; gold as a text color for paragraphs.

---

## 3. Typography Rules

A humane editorial serif for display paired with a warm, readable grotesque for body
and UI. Approachable and solid — credible, not technical. **Inter is banned.** Generic
serifs (Times, Georgia, Garamond) are banned; the serif here is a distinctive modern face.

- **Display / Headlines:** **Fraunces** (variable, optical) — warm, humanist serif with
  gentle character. Track-tight, weight-driven hierarchy. Headlines scale via `clamp()`,
  not raw huge sizes. Used for H1/H2 and pull-quotes.
- **Body / UI:** **Source Sans 3** (or **Public Sans** as institutional alt) — clean,
  trustworthy, excellent legibility at small sizes. Relaxed leading (1.6), body max-width
  ~65ch. Secondary text in Stone Steel.
- **Eyebrow / Labels:** Source Sans 3, uppercase, letter-spaced (`0.08em`), small, often
  in Harvest Gold or Forest. Used to label sections ("Programs", "Corporate Data").
- **Numerals / Codes:** For corporate-data values (UEI, CAGE, NAICS), use a tabular/mono
  treatment — **IBM Plex Mono** or the font's tabular-nums feature — so codes align and
  read as official record. Not a dashboard; just precise where precision signals rigor.

**Fonts are self-hosted or loaded from a single web-font source for THIS site only** —
no shared font package, no import from any other property's design system.

---

## 4. Component Stylings

- **Buttons:** Solid Forest fill for the single primary CTA per view (e.g., "Start a
  partner inquiry"), Deep Pine Ink text-on-light or Linen text-on-Forest. Tactile −1px
  translate on `:active`. Secondary = ghost/outline with Whisper Border + Forest text.
  No outer glow, no gradient, no custom cursor. Generous touch target (≥44px).
- **Cards:** Linen fill, generously rounded (1.25rem), 1px Whisper Border, and a soft,
  warm-tinted diffuse shadow (tint toward sand, never cool gray). Used only where
  elevation communicates grouping (program blocks, differentiator tiles). Corners
  consistent across the site.
- **Program / Service blocks:** NOT a 3-equal-card row. Use a **2-column zig-zag** (icon +
  text alternating sides) or a calm stacked list with a left Harvest-Gold rule. Each block:
  small line-icon, title (Fraunces), 1–2 sentence honest description.
- **Tables (Corporate Data / Certifications):** Quiet, editorial. Row dividers in Whisper
  Border, generous row padding, `<th scope>` labels in Stone Steel, values in Deep Pine
  Ink (codes in mono). Certification **status** rendered as a small text badge —
  "In progress" / "Eligible" — in muted tones, never a loud pill. Honesty is the design:
  in-progress reads as in-progress.
- **Inputs / Forms:** Label above input, helper/error text below, Forest focus ring +
  Harvest-Gold underline accent. Standard gap spacing. No floating labels. Honeypot field
  is `sr-only` and `tabindex="-1"`.
- **Eyebrow + rule motif:** Sections open with an uppercase eyebrow label and a short
  Harvest-Gold horizontal rule — the closest thing to a "seal" the brand uses. Recurs
  site-wide as the signature device (in place of inline-image hero typography, which does
  not fit this dignified, low-variance context).
- **Loaders / Empty states:** Not needed (fully static brochure). No spinners anywhere.

---

## 5. Layout Principles

- **Hero:** Left-aligned / split — legal name + tagline + one-line positioning on the
  left, a calm residential image (or warm textured panel) on the right. **Never centered.**
  No "scroll to explore", no bouncing chevron, no scroll arrow.
- **Grid:** CSS Grid for structure; no `calc()` percentage hacks. Contain content with a
  max-width (~1180px) centered container plus generous gutters.
- **Sections:** Alternate Warm Sand and Sage Wash banding for rhythm. Vertical section
  spacing via `clamp(3.5rem, 8vw, 7rem)`. Full-height areas use `min-h-[100dvh]`, never
  `h-screen`.
- **Feature rows:** Banned 3-equal-cards pattern → 2-column zig-zag or asymmetric grid.
- **Footer:** Moss Deep ground with Linen/sand text, WSH legal name, service area,
  contact, certifications-in-progress note, and a small "veteran-led, veteran-delivered"
  line. The footer stays focused on Watchpost alone.

---

## 6. Responsive Rules

- **Mobile-first.** All multi-column layouts collapse to a single column below 768px.
  Hero image stacks below the headline block. No horizontal scroll, ever.
- **Typography:** Headlines via `clamp()`; body min 1rem. Tables become stacked
  label/value pairs or scroll within a contained, clearly-bounded wrapper on the
  narrowest screens — never break the page width.
- **Touch targets:** ≥44px for all interactive elements. Mobile nav is a clean accessible
  menu (real `<button>`, `aria-expanded`, `aria-controls`, ESC to close, focus returned
  to the toggle on close). Nav links still work if JS fails.
- **Spacing:** Section gaps scale down proportionally on small screens.

---

## 7. Motion & Interaction

- **Restrained spring reveals** on section entry (fade + small translate-up), spring
  feel (`stiffness ~100, damping ~20`), staggered gently for lists — but subtle and
  brief. This is a dignified institution, not a product launch.
- **No perpetual/looping animations**, no shimmer, no float, no typewriter. The warmth
  comes from color, type, and space — not motion.
- **Performance:** Animate only `transform` and `opacity`. Honor
  `prefers-reduced-motion: reduce` — disable reveals entirely for those users.
- Hover states on cards/buttons are quiet: a slight shadow lift or −1px translate.

---

## 8. Anti-Patterns (Banned)

- No emojis anywhere (markup, alt, meta).
- No **Inter**; no generic serifs (Times, Georgia, Garamond).
- No pure black (#000000) — use Deep Pine Ink.
- No navy-dominant / gold defense-contractor styling; gold is a thin accent only.
- No neon, outer-glow, or oversaturated accents; no purple/electric-blue tech gradients.
- No gradient text on large headers.
- No 3-equal-column card row; no centered hero.
- No custom mouse cursors; no overlapping elements (clean spatial zones always).
- No "scroll to explore" / swipe / chevron filler.
- No fabricated data: **no invented veterans-served counts, units-managed numbers,
  dollar figures, uptime/percentage stats, or "by the numbers" panels.** The only
  numbers present are real, externally-published facts (e.g., the VA GPD per-diem rate,
  cited honestly) and the company's own real identifiers (NAICS, year). Where a value is
  unknown, show "Available upon request" or omit — never a placeholder number.
- No `LABEL // YEAR` typographic convention.
- No AI copy clichés ("Elevate", "Seamless", "Unleash", "Next-Gen").
- No broken Unsplash links — placeholders use `picsum.photos` or SVG, swapped for
  licensed photos later.
- **Self-contained branding:** every asset, name, and link on this site refers to
  Watchpost Supportive Housing alone. No outside companies, people, or affiliations are
  referenced anywhere (markup, comments, meta, alt text, filenames, or the OG image). The
  site reads as a fully independent firm.
