# Watchpost Supportive Housing — Brand Kit

*The single reference for designing handouts, capability statements, flyers, decks, and
any Watchpost marketing material. Everything here matches the live brand already in
production (the WSH marketing site). When something conflicts, the site's
`src/styles/global.css`, `src/config/company.ts`, and `DESIGN.md` win — this doc is the
portable summary of those.*

**Company:** Watchpost Supportive Housing, LLC
**Tagline:** *A place to land for those who served.*
**Owner / stakeholder:** Della Henry — Founder & CEO (service-disabled veteran)
**Last updated:** 2026-06-25

---

## 1. Brand at a glance

| | |
|---|---|
| **What we are** | A veteran-led supportive-housing provider for veterans across the Atlanta metro area and the State of Georgia. |
| **Feeling** | Warm, grounded, quietly confident — "a well-kept home on a calm street in late-afternoon light." Care + stability + safety. |
| **Not** | Clinical, corporate-tech, or military-hard. No navy-defense-contractor look, no neon, no flag-waving. |
| **Audience** | VA program officers, public housing authorities (PHAs), VSO partners, grant reviewers, landlords, referral case managers. |
| **The bar** | Mission credibility **and** operational competence, together. Warmth earns the read; precision earns the trust. |

---

## 2. Color

The full palette. Forest is the **single** primary brand color. Harvest Gold is a seal —
used sparingly, never as a large fill, never as body text.

| Role | Name | HEX | RGB | Use |
|---|---|---|---|---|
| **Brand** | Forest | `#3A5A40` | 58, 90, 64 | Primary brand color, CTA fill, headings accents, active states |
| Brand (dark) | Moss Deep | `#2C4632` | 44, 70, 50 | Hover/pressed; footer & dark-banner ground |
| Brand (light) | Forest Soft | `#4A6B50` | 74, 107, 80 | Lighter forest for large headings on sand |
| **Accent** | Harvest Gold | `#B08A2E` | 176, 138, 46 | Thin rules, eyebrow labels, focus underlines, icon ticks, the baseline in the mark |
| Accent (contrast) | Harvest Deep | `#8F6F22` | 143, 111, 34 | Harvest on light where more contrast is needed |
| **Text** | Pine Ink | `#22302A` | 34, 48, 42 | Primary text. Near-black with a green cast — never pure `#000` |
| Text (secondary) | Stone Steel | `#5B665E` | 91, 102, 94 | Secondary text, metadata, captions, eyebrow labels |
| **Surface** | Warm Sand | `#F7F5F0` | 247, 245, 240 | Primary background / canvas |
| Surface (card) | Linen | `#FFFFFF` | 255, 255, 255 | Card / container fill where elevation is earned |
| Surface (band) | Sage Wash | `#EAEDE6` | 234, 237, 230 | Alternating section banding |
| Border | Whisper | `rgba(34,48,42,0.10)` | — | 1px structural lines, table dividers, card edges |
| Border (strong) | Whisper Strong | `rgba(34,48,42,0.16)` | — | Slightly stronger dividers |

**CMYK (for print houses), approximate:**

- Forest `#3A5A40` → C64 M29 Y66 K33
- Moss Deep `#2C4632` → C68 M33 Y67 K47
- Harvest Gold `#B08A2E` → C26 M40 Y96 K10
- Pine Ink `#22302A` → C68 M46 Y60 K56
- Warm Sand `#F7F5F0` → C2 M2 Y5 K0

**Rules**
- **Forest** is the only primary brand color. Don't introduce a second strong color.
- **Harvest Gold is decorative only.** Thin rules, eyebrows, ticks, the mark's baseline.
  Never paragraph text on a light background (fails contrast). Never a big gold panel.
- Backgrounds alternate **Warm Sand** and **Sage Wash** for rhythm. Cards are **Linen**.
- Dark grounds (footers, cover bands) are **Moss Deep**, with Sand/Linen text.
- **Banned:** navy as a dominant surface, pure black, neon/oversaturated accents,
  purple or electric-blue tech gradients, gold body text.

**Contrast (verified intent):** Pine on Sand ≈ 12:1. Forest on Sand ≈ 6:1 (AA normal).
Stone on Sand ≈ 4.7:1 (AA normal). Keep body text in Pine or Stone on light surfaces.

Swatch sheet: [`brand/swatches/wsh-color-swatches.svg`](swatches/wsh-color-swatches.svg)
(and `.png`).

---

## 3. Typography

Three typefaces. All free, all Google-Fonts-available, all already self-hosted on the site.

| Role | Typeface | Weights | Where |
|---|---|---|---|
| **Display / headlines** | **Fraunces** (variable, optical serif) | 560–600 for headings | H1/H2, pull-quotes, the wordmark, big numbers |
| **Body / UI** | **Source Sans 3** *(Public Sans = institutional alt)* | 400 body, 600 labels | Paragraphs, captions, buttons, tables, eyebrows |
| **Codes / identifiers** | **IBM Plex Mono** | 400 / 500 | UEI, CAGE, NAICS, DUNS — anything that should align and read as official record |

**Setting it**
- **Headlines:** Fraunces, weight-driven hierarchy, tracking tight (`-0.01em`), tight
  leading (~1.12). Scale with size, not raw huge numbers. Let headlines balance-wrap.
- **Body:** Source Sans 3, ~17px, leading 1.6–1.65, line length ~65 characters max.
  Secondary text in Stone Steel.
- **Eyebrows / labels:** Source Sans 3, UPPERCASE, letter-spaced `0.08em`–`0.2em`, small,
  in Harvest Gold or Forest. This labels sections ("PROGRAMS", "CORPORATE DATA").
- **Codes:** IBM Plex Mono or tabular figures so columns of identifiers line up.

**Banned:** Inter (explicitly), and generic serifs (Times, Georgia, Garamond) as the
display face. Fraunces is the distinctive serif that carries the brand. *(Georgia is named
only as a last-ditch fallback inside SVG/CSS font stacks, never as a chosen display face.)*

**Google Fonts links (for Canva / Docs / Slides):**
- Fraunces — https://fonts.google.com/specimen/Fraunces
- Source Sans 3 — https://fonts.google.com/specimen/Source+Sans+3
- IBM Plex Mono — https://fonts.google.com/specimen/IBM+Plex+Mono

---

## 4. Logo system

The mark is a **sentinel chevron** with a point-dot, resting on a steady **harvest-gold
baseline** — a watch-point sheltering "a place to land." Original to Watchpost.

**Files** (in [`brand/logos/`](logos/)):

| File | What it is | Use on |
|---|---|---|
| `wsh-lockup-horizontal.svg` | **Primary** — icon + "Watchpost / SUPPORTIVE HOUSING" | Light headers, letterhead, doc headers |
| `wsh-lockup-horizontal-reversed.svg` | Same, light strokes/text | Moss/Forest/photo dark grounds, footers |
| `wsh-lockup-stacked.svg` | Centered icon-over-name | Covers, square placements, social profiles |
| `wsh-lockup-sdvosb.svg` | Lockup + one quiet "VETERAN-LED, VETERAN-DELIVERED" seal line | Capability statement header, gov-facing covers |
| `wsh-icon.svg` | Icon only (Pine + gold), transparent | Favicons, bullets, watermarks, tight spaces |
| `wsh-icon-mono.svg` | Icon only, single color (`currentColor`) | Stamps, embroidery, fax, 1-ink print, engraving |
| `wsh-icon-badge.svg` | Reversed icon on a rounded Forest tile | App icon, avatar, stamp |
| `wsh-icon-badge-512/1024/180.png` | Raster of the badge (transparent) | Anywhere SVG isn't accepted |
| `wsh-icon-1024.png` | Raster of the transparent icon | Handout watermarks, large placements |

**Clear space:** keep free space around the lockup equal to the **height of the chevron**
(the icon) on all sides. Don't crowd it.

**Minimum size:** lockup no smaller than **120px / ~1.1in** wide on screen/print;
icon-only no smaller than **24px**. Below that, drop to the icon.

**Placement & color**
- On Sand / Linen / Sage: use the standard (Pine + gold) lockup.
- On Moss / Forest / photos: use the **reversed** lockup. Ensure the photo area behind it
  is calm and dark enough for the Sand text to hold.
- The gold baseline stays gold in every version — it's the constant.

**Do not**
- Recolor the wordmark or fill the chevron with gold.
- Add a glow, gradient, drop shadow, or outline to the mark.
- Stretch, rotate, or condense it.
- Box the standard lockup inside a colored rectangle (the badge already serves that need).
- Place the standard lockup on a busy or low-contrast photo.
- Re-typeset the wordmark in another font.

> **Editing SVGs in a tool without Fraunces/Source Sans installed:** the lockup text will
> fall back to a serif. Either install the two Google fonts first, or convert the text to
> outlines/paths (Illustrator: *Type → Create Outlines*; Inkscape: *Path → Object to Path*)
> before exporting. The icon-only and badge files contain no text and are always safe.

---

## 5. Voice & messaging

**Personality:** Professional but warm. Mission-credible and operationally competent.
Plainspoken. Honest to a fault — that honesty *is* the brand.

**Sound like**
- Calm, declarative, specific. "We manage HQS-compliant rental housing for veterans
  referred through HUD-VASH." Not "We deliver world-class, best-in-class solutions."
- Veteran-to-veteran trust, stated quietly. Lived experience shapes the work; we don't
  oversell it.
- Precise where precision signals rigor (program names, NAICS, statuses).

**Don't sound like**
- Salesy or hype ("world-class," "cutting-edge," "revolutionary," "synergy").
- Military-hard or chest-thumping.
- Vague or padded. Cut filler.

**The honesty rule (non-negotiable — also a legal/contracting safeguard):**
Nothing is presented as awarded, active, or certified unless it truly is. Certifications
currently **in application** are stated as *in process*. Contract counts and program
volume we don't have are **never** implied. When a hard identifier (UEI, CAGE) isn't
issued yet, write **"Available upon request"** — never invent a number. This protects WSH
in federal/state procurement, where misstatement is disqualifying.

### Tagline & positioning

- **Tagline:** *A place to land for those who served.*
- **One-line positioning:** A veteran-led supportive-housing provider serving veterans
  across the Atlanta metropolitan area and the State of Georgia.
- **Set-aside positioning (understated):** SDVOSB · WOSB / EDWOSB · 8(a)-eligible
  *(stated as eligibility/in-process, see §7).*
- **The understated veteran line** (the one credential phrase to reuse):
  **"Veteran-led, veteran-delivered."**

### Boilerplate (drop-in)

> Watchpost Supportive Housing is a veteran-led provider of supportive housing services
> for veterans across the Atlanta metropolitan area and the State of Georgia. Founded by a
> service-disabled veteran with more than a decade of hands-on residential property
> management experience, Watchpost brings an operations-first foundation to HUD-VASH
> voucher property management, VA Grant and Per Diem (GPD) transitional housing, SSVF rapid
> re-housing, trauma-informed case management, and Housing Choice Voucher administration.

---

## 6. Layout & design language

Carry these into every handout, flyer, deck, and statement so materials feel like the site.

- **The signature device:** a section opens with an **UPPERCASE eyebrow label** + a short
  **Harvest-Gold horizontal rule**. This is the brand's "seal." Use it instead of big
  decorative hero type. Recurs everywhere.
- **Hero / cover:** left-aligned or split — name + tagline + one line on the left, a calm
  residential image or warm textured panel on the right. **Never centered-generic.**
- **Generous whitespace.** Density ~4/10. Let it breathe; never cram.
- **No 3-equal-cards row.** Use a 2-column zig-zag (icon + text alternating sides) or a
  calm stacked list with a left harvest-gold rule.
- **Cards:** Linen fill, rounded ~1.25rem (20px), 1px Whisper border, soft *warm-tinted*
  shadow (toward sand, never cool gray).
- **Tables:** quiet and editorial. Row dividers in Whisper, generous padding, header labels
  in Stone, values in Pine, codes in mono. Status badges are small muted **text** —
  "In progress" / "Eligible" — never loud pills. Honesty is the design.
- **Buttons (digital):** one solid Forest primary CTA per view; secondary = ghost/outline
  with Whisper border + Forest text. No glow, no gradient.
- **Imagery:** warm, residential, human, dignified — keys handed over, a tidy room in
  daylight, a calm one-on-one. Soft natural light. The site's `/public/images/` set is the
  reference for tone. Avoid stocky "corporate handshake" and anything clinical or somber.
- **Motion (digital only):** restrained. A few gentle spring reveals. No bouncing chevrons,
  no "scroll to explore," no spinners.

---

## 7. Company facts (source of truth for materials)

Pulled from `src/config/company.ts`. Use these verbatim; don't paraphrase legal facts.

- **Legal name:** Watchpost Supportive Housing, LLC
- **State of formation:** Georgia · **Year:** 2026
- **Service area:** State of Georgia; primary focus Atlanta MSA
- **Business size:** Small business per applicable NAICS size standards
- **Contact email:** contract@watchposthousing.com
- **Website:** https://www.watchposthousing.com
- **Phone / HQ / UEI / CAGE:** *not yet issued* → render as **"Available upon request"**;
  never invent.

**Primary NAICS** `624229` — Other Community Housing Services.
Others on file: `531311` Residential Property Managers · `624310` Vocational
Rehabilitation Services · `624221` Temporary Shelters · `624190` Other Individual &
Family Services · `561110` Office Administrative Services · `541611` Administrative
Management Consulting · `531390` Other Real Estate Activities.

**Core programs / service lines:**
1. HUD-VASH Voucher Property Management
2. Grant and Per Diem (GPD) Transitional Housing
3. Supportive Services for Veteran Families (SSVF)
4. Veteran Case Management & Service Coordination
5. Property Management for Veteran-Designated Housing
6. Section 8 Housing Choice Voucher (HCV) Administration

**Certifications — state with exact status (do not upgrade):**
- SDVOSB — *Application in process (SBA VetCert)*
- WOSB — *Application in process (SBA)*
- EDWOSB — *Application in process (SBA)*
- HUBZone — *Application in process (pending principal office)*
- 8(a) Business Development — *Eligible; Year 2 application planned*
- VA Vendor Information Pages (VIP) — *Registration in process*
- Georgia DVBE — *Application in process*
- GMSDC — *Application planned*
- City of Atlanta MBE/WBE; Fulton County MBE — *Application planned*

**Principal:** Della Henry, Founder & CEO — service-disabled veteran (100% P&T), 10+
years residential property management; PMP, C-PHM (NAHRO), COSP (NCHM), and Georgia SBDC
Federal Contracting Certificate all **in progress**.

**Regional familiarity (target partners, not signed agreements):** Atlanta Housing
Authority, Marietta Housing Authority, Fulton County, DeKalb County, Douglas County,
Atlanta VA Healthcare System.

---

## 8. Quick checklist before anything ships

- [ ] Forest is the only strong color; gold is hairlines/eyebrows only
- [ ] Headlines in Fraunces; body in Source Sans 3; codes in IBM Plex Mono
- [ ] An uppercase eyebrow + short gold rule opens each section
- [ ] No 3-equal-cards; whitespace generous; nothing centered-generic
- [ ] Logo has chevron-height clear space; correct light vs. reversed version
- [ ] Every certification says its true status; no invented UEI/CAGE/phone
- [ ] Veteran angle present but understated ("veteran-led, veteran-delivered")
- [ ] Tone: warm, plain, specific — no hype words
