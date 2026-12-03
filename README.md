# HoReCa Eco — website demo

A demo website for HoReCa Eco (@horeca__eco), a food-packaging supplier in Yerevan.
Built with Next.js 15, TypeScript, Tailwind CSS and Lucide icons. Available in Armenian (default), Russian and English.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Where to edit

| What | File |
|---|---|
| Phones, WhatsApp number, Instagram, maps link, certifications | `src/config/site.ts` |
| Products and categories (all 3 languages) | `src/data/products.ts` |
| All other text (hy / ru / en) | `src/i18n/dictionaries.ts` |
| Colours, radius, shadows | `tailwind.config.ts` |

## Adding real product photos

1. Put the photo in `public/products/`, for example `public/products/pizza-box.jpg`.
2. In `src/data/products.ts`, add `image: "/products/pizza-box.jpg"` to that product.
   The photo replaces the illustration on the card and in the product window.

Gallery tiles work the same way: add `photo: "/gallery/cups.jpg"` to a tile in
`src/components/sections/Gallery.tsx`.

## Before launch, confirm with the company

- The ISO / HACCP badge (`site.certifications`). Set it to `[]` to hide it.
- The exact address and Google Maps link (`site.mapsUrl`).
- Product names and features. Prices, sizes and stock are intentionally not shown; every product uses "Request price".

## How the forms work

Forms send nothing to a server. They validate the fields, show a summary and open WhatsApp
with the message already filled in, sent to `site.whatsapp`. A Telegram bot or email backend can be added later.

## Deploy

The project builds to plain static files (`output: "export"`), so it can go on Vercel, Netlify,
GitHub Pages or any static host. A GitHub Actions workflow (`.github/workflows/deploy.yml`) publishes to GitHub Pages on every push to `main` — enable it under Settings → Pages → Source: GitHub Actions.
