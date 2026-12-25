# MotoPark v3 — Design System

Snapa-adapted design vocabulary for MotoPark. Warmer blacks, moto-red accent instead of pure red-orange, same editorial restraint.

## Palette

| Token | Value | Use |
|-------|-------|-----|
| `--bg` | `#0A0E12` | Page background (warmer than Snapa's pure navy) |
| `--bg-elev` | `#11161C` | Elevated surfaces (cards, nav on scroll) |
| `--fg` | `#FAF9F6` | Primary text (warm off-white) |
| `--fg-muted` | `rgba(250, 249, 246, 0.60)` | Secondary text |
| `--fg-dim` | `rgba(250, 249, 246, 0.35)` | Tertiary text, hints |
| `--accent` | `#FF4B1F` | Brand accent — moto red-orange, used sparingly |
| `--accent-dim` | `rgba(255, 75, 31, 0.35)` | Progressive-reveal opacity (Snapa pattern) |
| `--border` | `rgba(250, 249, 246, 0.08)` | Hairlines |
| `--border-strong` | `rgba(250, 249, 246, 0.16)` | Borders on hover/active |

## Typography

- **Display font:** General Sans (Fontshare CDN), weights 400, 500, 600
- **Monospace** (small captions, category labels): JetBrains Mono — only when numbers/codes need tabular alignment
- **Letter-spacing:** aggressive negative tracking on display sizes (Snapa signature)
  - Display XL (120px+): `-0.05em`
  - Display L (56–80px): `-0.04em`
  - Display M (32–48px): `-0.03em`
  - Heading (20–28px): `-0.02em`
  - Body: `0`
  - Micro-caption (uppercase): `+0.08em`
- **Weight:** 500 is the default for display and heading (NOT bold). Bold 600 only for the brand wordmark.

## Type scale

| Token | Size (clamp) | Weight | Tracking | Use |
|-------|--------------|--------|----------|-----|
| `--fs-wordmark` | `clamp(96px, 20vw, 280px)` | 600 | -0.06em | Hero wordmark only |
| `--fs-display-xl` | `clamp(48px, 9vw, 128px)` | 500 | -0.05em | Section heroes |
| `--fs-display-l` | `clamp(36px, 6vw, 72px)` | 500 | -0.04em | Section titles |
| `--fs-display-m` | `clamp(28px, 4vw, 44px)` | 500 | -0.03em | Feature titles |
| `--fs-heading` | `clamp(20px, 2vw, 28px)` | 500 | -0.02em | Card titles |
| `--fs-body-l` | `18px` | 400 | 0 | Lead paragraphs |
| `--fs-body` | `16px` | 400 | 0 | Body |
| `--fs-caption` | `13px` | 500 | +0.08em | Uppercase labels |
| `--fs-micro` | `11px` | 500 | +0.1em | Footer micro |

## Spacing scale (8-point)

`--sp-1: 4px`, `--sp-2: 8px`, `--sp-3: 12px`, `--sp-4: 16px`, `--sp-5: 24px`, `--sp-6: 32px`, `--sp-7: 48px`, `--sp-8: 64px`, `--sp-9: 96px`, `--sp-10: 128px`, `--sp-11: 192px`, `--sp-12: 256px`

**Section vertical rhythm:** `--sp-11` between major sections. Snapa-style breathing room.

## Layout

- **Grid:** 12-column, max-width `1440px`, horizontal gutters `clamp(16px, 4vw, 48px)`
- **Content column:** max-width `72ch` for long text
- **Edge-to-edge:** hero, galleries, full-bleed imagery

## Motion

- **Smooth scroll:** Lenis, duration `1.2s`, easing `t => Math.min(1, 1.001 - Math.pow(2, -10*t))`
- **Reveal pattern:** opacity `0 → 1` + translateY `20px → 0`, duration `0.8s`, easing `[0.22, 1, 0.36, 1]`, triggered at 20% viewport
- **Scroll-linked:** GSAP + ScrollTrigger for pin + progress-driven (progressive list opacity in characteristics section)
- **Text split:** letter-by-letter reveal on hero with stagger `0.02s` — Framer Motion variants, no SplitText dep (free)
- **Respect:** `prefers-reduced-motion` → disable Lenis, replace reveals with instant opacity

## Components (first wave)

| Component | File | Snapa reference |
|-----------|------|-----------------|
| `Wordmark` | `components/brand/Wordmark.jsx` | The huge "Snapa" at viewport open |
| `Nav` | `components/layout/Nav.jsx` | Top-right fixed menu, minimal, opacity on scroll |
| `Footer` | `components/layout/Footer.jsx` | Minimal, left credits + right nav |
| `Section` | `components/layout/Section.jsx` | Full-width wrapper with vertical rhythm |
| `Reveal` | `components/motion/Reveal.jsx` | Framer-motion fade-up on scroll into view |
| `ProgressiveList` | `components/motion/ProgressiveList.jsx` | The "01. 02. 03." opacity-reveal list from Snapa's Characteristics |
| `StickyMedia` | `components/motion/StickyMedia.jsx` | Pinned image column with text scrolling beside it |

## Page map (Snapa section → MotoPark page)

| Snapa section | What MotoPark reuses | MotoPark page |
|---------------|----------------------|---------------|
| Wordmark hero | Giant "MOTOPARK" opening | `/` |
| "A new standard" headline | "Gear for every ride" rewritten | `/` |
| Characteristics list (4 items) | "Why MotoPark" (genuine gear / 5k riders / 25 brands / pan-India) | `/` |
| Flat Base + Stability (sticky media + text) | Category deep-dive (Helmets / Riding Gear / Luggage) | `/collections/<slug>` |
| Big Prints | Hero product spotlight | `/product/<id>` |
| Choose presets | Category chooser grid | `/store` |
| Control from phone | MotoBuddy AI assistant explainer | `/` or dedicated |
| Make Moments Physical | "Visit the shop in Vizag" closing | `/` footer area |

## What Snapa does NOT have — MotoPark must build

- Product grid with filters (left-rail facets)
- Product card (image, name, brand, price, strike price, badges)
- Cart drawer
- Checkout flow (address, delivery, payment)
- Account dashboard
- Search with autosuggest
- Admin UI (**staying on current motopark-web — out of scope for v3**)

For these: borrow Snapa's vocabulary (type, palette, spacing, motion) but structure follows e-commerce norms. Don't force a landing-page pattern on a product grid.

## Rules

1. Accent (`--accent`) is a condiment, not a sauce. Use on ≤10% of surface at a time.
2. No border-radius above `8px` except on buttons (which are `999px` pill).
3. No drop shadows. Elevation is `--bg-elev` only.
4. All display type at weight 500. Bold weights reserved for `Wordmark`.
5. If a page needs a feature Snapa doesn't have (filters, cart), do NOT invent a Snapa-style for it. Use clean, functional e-commerce UI with the same palette.
