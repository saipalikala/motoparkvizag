# MotoPark v3

Full frontend redesign of the MotoPark storefront, inspired by [Snapa](https://snapa.sites.uprock.pro).

**Status:** foundation (Dec 24, 2026). Built in parallel with `../motopark-v2/`, which stays as the live fallback until v3 reaches parity.

## Stack

- React 19 + Vite
- React Router 7
- Lenis (smooth scroll) + GSAP + ScrollTrigger (scroll animation)
- Framer Motion (component reveals)
- Fontshare — General Sans (variable)
- Lucide icons

## Run

```sh
cd motopark-v3
npm install
npm run dev
```

Opens on http://localhost:5174 (so v2 can still run on 5173).

Backend API URL comes from `.env` — copy `.env.example` → `.env` and set `VITE_API_URL=http://localhost:5000` if running backend locally, or point at the Render URL once it's deployed.

## Where to look

- `DESIGN_SYSTEM.md` — colors, type, spacing, motion, component map. **Read this before writing any component.**
- `src/styles/tokens.css` — design tokens as CSS variables (single source).
- `src/styles/base.css` — reset + typography defaults.
- `src/pages/` — one folder per route.
- `src/components/motion/` — Reveal, ProgressiveList, StickyMedia (motion primitives used across pages).
- `src/components/layout/` — Nav, Footer, Section.

## Progress

| Phase | Status | Dates |
|-------|--------|-------|
| Foundation (tokens, base, nav, footer, home hero) | ✅ done | Dec 24 |
| Home page (7 sections: hero · characteristics · category sticky · featured · MotoBuddy · brand strip · closing) | ✅ done | Dec 24 |
| Store (grid + filter rail + sort) · Product detail · Category · Brands · Brand · Collections · Cart · Account · 404 | ✅ done | Dec 24 |
| Checkout flow (address, delivery, payment summary) | ⚪ pending | Dec 26-28 |
| Search + autosuggest | ⚪ pending | Dec 29-30 |
| Auth (real OTP form, token flow) | ⚪ pending | Dec 31 - Jan 2 |
| API wiring (replace mock.js with real fetch) | ⚪ pending | Jan 3-5 |
| Polish + swap v3 live on motoparkvizag.in | ⚪ pending | Jan 6-10 |
