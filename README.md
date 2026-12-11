# Zaayka (zaayka.in) — Royal Indian Kitchen & Interactive Recipe Platform

Interactive Next.js (App Router), Tailwind CSS, and Framer Motion web application for **Zaayka (zaayka.in)**.

## Features
- **Sticky Glassmorphism Navbar (`EN | हिंदी`):** Mobile slide-out drawer with instant bilingual toggling saved in `localStorage`.
- **Interactive Rotating Thali Hero:** Smooth 5-dish rotating royal platter synced directly with the Thali Builder.
- **Build Your Royal Thali:** Live katori placement animation, itemized GST (5%) receipt, WhatsApp ordering link, and `localStorage` combo saving.
- **3D Flipping Menu Book:** 8-page spread on desktop, swipeable portrait pages on mobile, category quick-jump pills, and quick-add to Thali.
- **Authentic Recipes Spotlight:** Modal with dynamic `1x / 2x / 4x` serving multiplier and step-by-step guides.
- **Indian Recipe Cost & Ingredient Calculator:** Supports 2–50 guests with automatic `g → kg` / `ml → L` conversion, INR market estimates, and copyable WhatsApp grocery lists.
- **Table Reservations & SEO:** Instant `#ZYK-XXXX` booking confirmation tickets, WhatsApp handoff, OpenGraph metadata, and `Restaurant` + `Recipe` JSON-LD.

## Development

```bash
pnpm install
pnpm dev
```

## Production Build

```bash
pnpm lint
pnpm build
pnpm start
```
