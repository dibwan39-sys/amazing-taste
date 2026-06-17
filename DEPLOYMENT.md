# 🚀 Amazing Taste — Deployment Guide

**Architecture:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind. **No database.**
All content lives in static TypeScript files under `data/`. Ordering is via WhatsApp.

This makes the site a perfect fit for **GitHub + Vercel** — static/serverless, zero
infrastructure, zero maintenance.

---

## 1. Push to GitHub

```bash
git init
git add .
git commit -m "Amazing Taste — static, database-free"
gh repo create amazing-taste --private --source=. --push
# or: git remote add origin <url> && git branch -M main && git push -u origin main
```

## 2. Deploy on Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
2. Framework preset: **Next.js** (auto-detected). Build command: `next build`.
3. Add the environment variables below.
4. Deploy. ✅ Done — HTTPS/SSL is automatic.

## 3. Environment variables

| Variable | Notes |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | digits only, e.g. `918792576675` |
| `NEXT_PUBLIC_SITE_URL` | final domain — used by QR code, sitemap, SEO |

(That's all — no database URL, no admin secrets.)

## 4. Custom domain & SSL

Project → **Settings → Domains** → add your domain and follow the DNS steps.
SSL is provisioned automatically. Then set `NEXT_PUBLIC_SITE_URL` to the domain and
redeploy so the QR code and sitemap are correct.

---

## ✏️ Updating content (developer-managed)

All content is edited in code, then committed — Vercel redeploys automatically.

| To change… | Edit |
|---|---|
| Menu items / prices / images | `data/menu.ts` |
| Offers | `data/offers.ts` |
| Reviews | `data/reviews.ts` |
| Currency / hours | `data/settings.ts` |
| Brand name, contact, WhatsApp, socials | `config/brand.ts` |
| UI text (AR/EN) | `lib/i18n.ts` |

Product images live in `public/menu/` and the logo in `public/logo/`.
To add a dish: drop the image in `public/menu/`, add an entry to `products` in
`data/menu.ts`, commit, and push.

## Post-deploy checklist

- [ ] `/` and `/menu` load with images + logo.
- [ ] Add items → **تأكيد الطلب عبر واتساب** opens `wa.me/<number>` with the order.
- [ ] Floating WhatsApp button works on every page.
- [ ] `NEXT_PUBLIC_SITE_URL` matches the live domain (QR + sitemap).
