# Watchpost Supportive Housing — Brand Kit

Everything you need to design handouts, capability statements, flyers, decks, and other
WSH marketing materials — and keep them consistent with the live WSH website.

This kit is **extracted from the production brand**, not invented: colors come from
`src/styles/global.css`, facts from `src/config/company.ts`, rationale from `DESIGN.md`.
If anything here drifts from those files, those files win.

---

## Start here

| You want to… | Open |
|---|---|
| Understand the brand (colors, type, voice, rules) | **[`brand_kit.md`](brand_kit.md)** ← the main doc |
| Drop a logo into a design | [`logos/`](logos/) — pick the right lockup (table below) |
| Send a capability statement to a CO / PHA / VA / prime | [`templates/capability_statement.pdf`](templates/capability_statement.pdf) (edit the `.html`, re-export) |
| Hand a flyer to a referral / community partner | [`templates/handout_one_pager.pdf`](templates/handout_one_pager.pdf) (edit the `.html`, re-export) |
| Print a business card | [`templates/business_card.pdf`](templates/business_card.pdf) (front + back, edit the `.html`) |
| Use branded letterhead / stationery | [`templates/letterhead.pdf`](templates/letterhead.pdf) (type into the `.html`, re-export) |
| Open a pitch / capability deck | [`templates/slide_cover.png`](templates/slide_cover.png) (1280×720 — drop onto slide 1) |
| Grab hex values fast | [`swatches/wsh-color-swatches.png`](swatches/wsh-color-swatches.png) |

---

## The 30-second brand

- **Colors:** Forest `#3A5A40` (only strong color) · Harvest Gold `#B08A2E` (hairlines &
  eyebrows only) · Pine Ink `#22302A` (text) · Warm Sand `#F7F5F0` (background) ·
  Sage Wash `#EAEDE6` · Stone `#5B665E` · Moss `#2C4632` (dark grounds).
- **Type:** **Fraunces** (headlines) · **Source Sans 3** (body) · **IBM Plex Mono** (codes).
  All free on Google Fonts.
- **Signature device:** an UPPERCASE eyebrow + a short gold rule opens every section.
- **Tagline:** *A place to land for those who served.*
- **Veteran angle:** present but **understated** — the line to reuse is
  **"Veteran-led, veteran-delivered."**
- **Honesty rule:** never claim a certification is awarded when it's *in process*; never
  invent a UEI/CAGE/phone — write *"Available upon request."* (This protects WSH in
  procurement.)

Full detail, do's and don'ts, contrast notes, and all company facts live in
[`brand_kit.md`](brand_kit.md).

---

## Logo files — which one to use

All in [`logos/`](logos/). SVG = infinitely scalable, best for print and design tools.
PNG = for anywhere SVG isn't accepted.

| File | Use |
|---|---|
| `wsh-lockup-horizontal.svg` | **Primary.** Light backgrounds — letterhead, doc headers, footers of light pages |
| `wsh-lockup-horizontal-reversed.svg` | Same, for **dark / forest / photo** backgrounds |
| `wsh-lockup-stacked.svg` | Square-ish spots — covers, social profile, centered placements |
| `wsh-lockup-sdvosb.svg` | Adds one quiet "veteran-led, veteran-delivered" seal line — gov-facing covers |
| `wsh-icon.svg` | Icon only (Pine + gold) — favicons, bullets, watermarks, tight spaces |
| `wsh-icon-mono.svg` | Icon, single color — stamps, embroidery, fax, 1-ink print |
| `wsh-icon-badge.svg` | Reversed icon on a rounded forest tile — app icon / avatar |
| `wsh-icon-badge-{512,1024,180}.png` | Raster badge (transparent) — social, favicons |
| `wsh-icon-1024.png` | Raster transparent icon — large/watermark placements |

**Clear space:** keep space equal to the chevron's height around the lockup.
**Min size:** lockup ≥ ~1.1in wide; icon ≥ 24px (drop to icon below that).
**Never:** recolor the wordmark, gold-fill the chevron, add glow/gradient/shadow, stretch,
rotate, or box the standard lockup.

> **Editing an SVG lockup in a tool that doesn't have Fraunces + Source Sans installed?**
> The text will fall back to a generic serif. Either install the two Google fonts first,
> or convert text to outlines before exporting (Illustrator: *Type → Create Outlines*;
> Inkscape: *Path → Object to Path*). The **icon** and **badge** files have no text and are
> always safe to use anywhere.

---

## Using the templates

Every template is **self-contained HTML** that pulls the brand fonts from Google Fonts.
The print pieces export to clean **1-page US-Letter PDFs**; the slide cover exports to a
**1280×720 PNG**.

| Template | Output | Notes |
|---|---|---|
| `capability_statement.html` | 1-page Letter PDF | + `.md` twin for Word/Docs. The #1 gov-outreach doc. |
| `handout_one_pager.html` | 1-page Letter PDF | Warm partner/referral flyer. |
| `business_card.html` | Letter PDF, front + back at exact size | 3.5×2in trim, 0.125in bleed, dashed trim guides. |
| `letterhead.html` | 1-page Letter PDF | Print blank as stationery, or type a letter into it. |
| `slide_cover.html` | 1280×720 PNG | Drop onto slide 1 of a Slides/PowerPoint/Canva deck. |

**To produce a PDF (the print pieces):**
1. Open the `.html` in **Chrome or Edge**.
2. **File → Print** (Cmd/Ctrl+P).
3. **Save as PDF**, **Background graphics ON**, margins **None** (or Default).

**To produce the slide-cover PNG:** open `slide_cover.html` in Chrome sized to 1280×720 and
take a screenshot, or run headless:
`"…/Google Chrome" --headless --window-size=1280,720 --screenshot=slide_cover.png "file://…/slide_cover.html"`

**To edit the content:** open the `.html` in any text editor; spots needing your input are
marked **`EDIT`** in comments. Common edits:
- Add a **phone** number once a public business line exists.
- Replace **UEI / CAGE** "Available upon request" only once the codes are actually issued
  — **never invent them.**
- (Handout) swap the textured hero panel for a **photo** — see the comment on `.hero .right`.
- (Card / Letterhead / Slide) change the **signer/presenter** if it isn't Della.

**`capability_statement.md`** is a plain-text twin of the capability statement for when you'd
rather build it in Word / Google Docs. Keep it in sync with the HTML.

The committed `.pdf` / `.png` files are pre-rendered samples — regenerate them after any edit.

---

## Using this in Canva / Google Docs / Slides / Figma

1. **Fonts:** install/enable **Fraunces**, **Source Sans 3**, **IBM Plex Mono** (all free,
   all on Google Fonts — links in `brand_kit.md` §3). In Canva, search them in the font
   picker; in Google Docs, *More fonts*.
2. **Colors:** add the hexes from `brand_kit.md` §2 as brand colors / a palette so they're
   one click away. The Forest/Gold/Pine/Sand four are the ones you'll use most.
3. **Logo:** upload the SVGs (Canva Pro / Figma take SVG directly) or the PNG badge.
4. **Recreate the signature device:** a small UPPERCASE letter-spaced label in
   Harvest Gold, then a short 2px gold line under it, then your heading. That one move
   makes anything instantly read as Watchpost.

---

## What's in this kit

```
brand/
├── README.md                      ← you are here
├── brand_kit.md                   ← the full brand guidelines (the main doc)
├── logos/
│   ├── wsh-lockup-horizontal.svg          (primary)
│   ├── wsh-lockup-horizontal-reversed.svg (for dark grounds)
│   ├── wsh-lockup-stacked.svg
│   ├── wsh-lockup-sdvosb.svg               (with veteran seal line)
│   ├── wsh-icon.svg  /  wsh-icon-mono.svg
│   ├── wsh-icon-badge.svg
│   └── *.png                               (raster badge + icon)
├── swatches/
│   └── wsh-color-swatches.svg / .png
└── templates/
    ├── capability_statement.html / .md / .pdf   (gov-outreach 1-pager)
    ├── handout_one_pager.html / .pdf            (partner/referral flyer)
    ├── business_card.html / .pdf                (front + back, with bleed)
    ├── letterhead.html / .pdf                   (stationery / letter template)
    └── slide_cover.html / .png                  (16:9 deck title slide)
```

*Watchpost Supportive Housing, LLC · Veteran-Led · Veteran-Delivered · Maintained alongside
the WSH marketing site.*
