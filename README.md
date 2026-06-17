# Amazing Taste 🍽️ · المذاق الرائع

A luxury, bilingual (Arabic RTL / English LTR) restaurant website built with
**Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

**No database. No backend. No admin login.** All content is static TypeScript in
`data/`, and ordering happens through **WhatsApp**. Update content via code + redeploy.

## Features

- 🌐 Bilingual AR/EN with one-click toggle and automatic RTL/LTR.
- 🥇 Gold & black luxury theme (Playfair Display + Inter + Cairo).
- 🍽️ Menu with category filter, live search, diet badges, and logo watermark.
- 🛒 Cart (localStorage) with a slide-in drawer and multi-item support.
- 💬 WhatsApp checkout — generates the order message and opens the chat directly.
- 🎉 Offers, ⭐ reviews, 📱 downloadable menu QR, and a WhatsApp-based order page.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Configuration

Set in `.env` (see `.env.example`):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, digits only (e.g. `918792576675`) |
| `NEXT_PUBLIC_SITE_URL` | Public URL for the QR code, sitemap, and SEO |

## Editing content

| To change… | Edit |
|---|---|
| Menu / prices / images | `data/menu.ts` (+ images in `public/menu/`) |
| Offers | `data/offers.ts` |
| Reviews | `data/reviews.ts` |
| Currency / hours | `data/settings.ts` |
| Brand, contact, WhatsApp, socials | `config/brand.ts` |
| UI strings (AR/EN) | `lib/i18n.ts` |

## Pages

Home · Menu · Cart · Offers · Reviews · Contact (Delivery) · QR Menu · Track Order

## Deployment

See **[DEPLOYMENT.md](DEPLOYMENT.md)** — optimized for GitHub + Vercel (one click, free SSL).
