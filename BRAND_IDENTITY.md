# FreeShare — Brand Identity Guide

> **Core promise:** *"Someone’s unused, someone else’s useful."*  
> **Tagline:** *Give what you don’t need. Find what you do. Keep sharing.*  
> **Process pill:** *Give → Discover → Pass it on*

This guide defines FreeShare’s visual, typographic, color, motion, and verbal identity extracted from the main landing page so every future page, feature, component, and asset feels unmistakably consistent.

---

## 1. Brand Essence & Voice

- **Mission:** Make passing useful things on as easy as getting them — turning forgotten items into valued resources inside trusted communities.
- **Personality:** Warm, neighborly, practical, optimistic, understated, trustworthy.
- **Voice principles:**
  - **Plain & human:** Write short, warm sentences that sound like a helpful neighbor (*"Good things deserve another home."*).
  - **Action-oriented without hype:** Invite, don't shout (*"Start sharing"*, *"Find your community"*, *"See what sharing can achieve"*).
  - **Community-first:** Highlight shared networks — neighbourhoods, societies, campuses, hostels, workplaces, and clubs.
  - **Grounded sustainability:** Focus on everyday usefulness and thoughtful consumption, never guilt-tripping.

### Core Copy Anchors
- **Wordmark:** `FreeShare` (Inter Tight SemiBold `600`, `24px`, tracking `-0.03em`)
- **Primary philosophy:** *"We don’t need more things. We need to make better use of the things we already have."*
- **Recurring micro-lines:**
  - `Give → Discover → Pass it on`
  - `Good things deserve another home.`
  - `If someone can use it, it might deserve another home.`

---

## 2. Color System

All colors live as CSS custom properties in [`src/styles/brand.css`](./src/styles/brand.css) and TypeScript exports in [`src/data/brandTokens.ts`](./src/data/brandTokens.ts).

### Primary Brand Greens
| Token | Hex | Role |
|---|---|---|
| `--fs-green` | `#244B3A` | Primary brand color — CTAs, active tabs, hover states, accents |
| `--fs-green-dark` | `#1B3A2D` | Deep forest green — button hover, dark feature/philosophy cards |
| `--fs-quote-divider` | `#4A6656` | Subtle divider on dark green surfaces |

### Neutrals & Surfaces
| Token | Hex | Role |
|---|---|---|
| `--fs-bg` | `#FFFFFF` | Primary page & card surface |
| `--fs-soft-bg` | `#F7F7F5` | Warm neutral alternate section background |
| `--fs-sage-bg` | `#E9F0E5` | Signature sage alternate section background |
| `--fs-ink` | `#17171A` | Primary body & heading text |
| `--fs-ink-muted` | `#55555C` | Captions, card descriptions, supporting copy |
| `--fs-ink-subtle` | `#6B6B72` | Secondary labels & community group words |
| `--fs-border` | `#E7E7E9` | Default card borders, pills, section dividers |
| `--fs-border-btn` | `#D9D9DD` | Secondary buttons & tab outlines |
| `--fs-border-input` | `#8A8A90` | Form input borders |

### Dark Surface Text
| Token | Hex | Role |
|---|---|---|
| `--fs-quote-ink` | `#F7F4EC` | Warm cream primary text on `#1B3A2D` |
| `--fs-quote-sub` | `#CBD8CF` | Muted sage secondary text on `#1B3A2D` |

### Illustration & Accent Tints
| Token | Hex | Paired Ink | Role |
|---|---|---|---|
| `--fs-ph-green` | `#D5DFCB` | `#244B3A` | Photo placeholders, founder avatar badge |
| `--fs-il-green` | `#E4ECDD` | `#244B3A` | Sage illustration cards & badges |
| `--fs-il-warm` | `#F6E7D2` | `#5A3B10` | Warm cream illustration cards & badges |
| `--fs-il-blue` | `#DCE7F0` | `#1E3A52` | Soft sky illustration cards & badges |

### Color Usage Ratio
- **~70%** White & warm neutral/sage breathing room (`#FFFFFF`, `#F7F7F5`, `#E9F0E5`)
- **~20%** Crisp dark charcoal ink (`#17171A`, `#55555C`)
- **~10%** Forest green anchor (`#244B3A`, `#1B3A2D`) and soft pastel tints

---

## 3. Typography

- **Primary Font Family:** `Inter Tight`, sans-serif (self-hosted latin `woff2` in `public/fonts/inter-tight-latin.woff2` + Google Fonts fallback for extended unicode ranges).
- **Weights:** `400` (body), `500` (headings, buttons, tabs), `600` (wordmark, emphasis).
- **Smoothing:** `-webkit-font-smoothing: antialiased`.

| Element | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|
| Hero `h1` | `clamp(42px, 5.4vw, 70px)` | `500` | `1.05` | `-0.03em` |
| Section `h2` | `clamp(34px, 4.4vw, 52px)` | `500` | `1.05` | `-0.03em` |
| Quote / Pull-quote | `clamp(28px, 3.8vw, 44px)` | `400–500` | `1.25` | `-0.02em` |
| Card `h3` | `21px–23px` | `500` | `1.05` | `-0.03em` |
| Brand wordmark | `24px` | `600` | `1` | `-0.03em` |
| Body copy | `17px` | `400` | `1.6` | normal |
| Nav / Footer links | `15px` | `400` | normal | normal |
| Pills / Tags / Notes | `13px–14px` | `400–500` | normal | normal |

---

## 4. Layout, Spacing & Shape

- **Content container max width:** `1120px` (centered using `max(24px, calc((100% - 1120px) / 2))`)
- **Section vertical padding:** `88px` desktop (`64px` mobile)
- **Breakpoints:**
  - `≤ 900px`: Navigation wraps cleanly to 2 rows.
  - `≤ 760px`: Grids & bento collapse to 1 column; sticky scroll sections fall back to native horizontal/vertical flow.
- **Border Radii:**
  - Pills, buttons, inputs, avatar, circular badges: `999px` / `50%`
  - Feature / dark philosophy card: `32px`
  - Standard cards & stacked deck images: `24px`
  - Media placeholders & strip photos: `16px–18px`
  - Tab buttons: `14px`

---

## 5. Elevation & Motion

### Elevation
- **Cards (resting):** `1px solid #E7E7E9` (optional soft shadow `0 10px 28px rgba(23, 23, 26, 0.05)`)
- **Cards (hover):** `border-color: rgba(36, 75, 58, 0.28)` + `0 16px 36px rgba(23, 23, 26, 0.08)`
- **Buttons (hover):** `0 8px 20px rgba(27, 58, 45, 0.22)`
- **Stacked images:** `0 8px 24px #0002` with `4px solid #FFFFFF` frame

### Motion Language
- **Signature easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (calm, weighted, springless settle)
- **Card deck spring:** `cubic-bezier(0.3, 1.3, 0.5, 1)` (playful slight overshoot for interactive stack switching)
- **Hover feedback:** Subtle lift (`-2px` to `-8px`), soft zoom (`1.04–1.08`), and color shift to `#244B3A` — always instantaneous (`transition-delay: 0ms`) once revealed.
- **Scroll choreography:** Smooth fade-in from bottom on sections (`0.85s`) and staggered element pop-ups (`65ms` sibling step, capped at `360ms`). Scrollbars are hidden visually while preserving full scrolling.

---

## 6. Imagery Direction

- **Photography:** Warm natural daylight, candid everyday moments, lived-in homes/campuses/courtyards, earthy greens & woods. Avoid overly glossy corporate stock photography.
- **Illustrations:** Flat minimalist gouache/vector style with generous padding, centered single subject, matched to the three brand pastel tints (`#E4ECDD`, `#F6E7D2`, `#DCE7F0`).
- **Framing:** Respect each photo’s natural aspect ratio (`3:4` portrait for community cards, `4:3` for steps & problem cards, `1:1` / `cover` matching bento spans).

---

## 7. Reusable Brand Files

- [`src/styles/brand.css`](./src/styles/brand.css) — CSS custom properties, `@font-face` rules, typography baseline, and shared UI primitives (`.fs-btn`, `.fs-card`, `.fs-brand`, `.fs-tag`).
- [`src/data/brandTokens.ts`](./src/data/brandTokens.ts) — Typed JS/TS design tokens for React inline styles, charts, and third-party libraries.
