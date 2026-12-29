# Al-Turath — Antiques & Home Decor

Next.js (App Router) + TypeScript + Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/page.tsx` — page composition and top-level state (language, open product modal)
- `app/layout.tsx` — fonts (Cormorant Garamond, Inter, Amiri, Noto Sans Arabic) and global metadata
- `components/` — Header, Hero, archive index/inspector, Provenance, Payments, Footer, ProductModal
- `lib/i18n.ts` — English/Arabic translation dictionary
- `lib/products.ts` — product catalog, plus the WhatsApp number and email that orders are sent to
- `components/IntroOverlay.tsx` — once-per-session brand entrance with skip and replay

## Editing content

- Product copy, prices and icons: `lib/products.ts`
- All other text (nav, hero, sections): `lib/i18n.ts`
- Order destination: `WA_NUMBER` and `ORDER_EMAIL` at the top of `lib/products.ts`
- Theme colors: CSS variables in `app/globals.css`, mapped to Tailwind in `tailwind.config.ts`
- Fonts: `app/layout.tsx`
- App icons and install metadata: `app/icon.svg`, `app/apple-icon.png`, and `public/site.webmanifest`

## Notes

- The "Buy Now" flow opens a form that hands off to the customer's own WhatsApp or email app with the order pre-filled — there's no backend or payment processing wired up yet.
- The payment methods section is a visual list of accepted methods, not a live payment integration.
- Light/night theme preference is stored in local storage and applied before page content paints; the entrance can be replayed from the footer.
- The archive index selects an item for a structured inspector and quick preview; the full detail/order modal remains available from that preview.
- Archive imagery uses a fixed 4:3 frame to avoid layout shift. Desktop hover and keyboard focus reveal alternate photography when available.
