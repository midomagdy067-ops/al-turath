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
- `components/` — Header, Hero, Collection, Provenance, Payments, Footer, ProductModal
- `lib/i18n.ts` — English/Arabic translation dictionary
- `lib/products.ts` — product catalog, plus the WhatsApp number and email that orders are sent to

## Editing content

- Product copy, prices and icons: `lib/products.ts`
- All other text (nav, hero, sections): `lib/i18n.ts`
- Order destination: `WA_NUMBER` and `ORDER_EMAIL` at the top of `lib/products.ts`
- Colors and fonts: `tailwind.config.ts`

## Notes

- The "Buy Now" flow opens a form that hands off to the customer's own WhatsApp or email app with the order pre-filled — there's no backend or payment processing wired up yet.
- The payment methods section is a visual list of accepted methods, not a live payment integration.
