# ✅ Amazing Taste — First Release Checklist

Static Next.js site (no database, no admin, WhatsApp ordering). Target: **GitHub → Vercel**.

## 0. Pre-flight (already done)
- [x] Production build passes — `npm run build` (14 routes, 0 errors/warnings)
- [x] Gallery restored (static images from `/public/gallery`, auto-scanned at build)
- [x] No database / admin / auth / upload code remains
- [x] Project has its own git repo (separate from the home folder)
- [x] `.gitignore` excludes `node_modules`, `.next`, `.env`

## 1. Configure before launch
- [ ] Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only, e.g. `918792576675`)
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the final domain
- [ ] Review menu/prices in `data/menu.ts`, offers, reviews
- [ ] Replace gallery images in `public/gallery/` if desired

## 2. Push to GitHub
Create an empty repo at https://github.com/new (name e.g. `amazing-taste`), then:

```bash
git remote add origin https://github.com/<you>/amazing-taste.git
git push -u origin main
```

## 3. Deploy on Vercel
1. https://vercel.com → **Add New → Project** → import the repo.
2. Framework: **Next.js** (auto). Build: `next build` (also set in `vercel.json`).
3. **Environment Variables** → add:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
   - `NEXT_PUBLIC_SITE_URL`
4. **Deploy.**

## 4. Custom domain & SSL
- [ ] Project → **Settings → Domains** → add domain, follow DNS.
- [ ] SSL is automatic. Then update `NEXT_PUBLIC_SITE_URL` → redeploy.

## 5. Post-launch smoke test
- [ ] `/` loads with logo + hero
- [ ] `/menu` shows all items with images + ₹ prices
- [ ] `/gallery` opens; lightbox works; images lazy-load
- [ ] Add to cart → **تأكيد الطلب عبر واتساب** opens the right WhatsApp chat
- [ ] Floating WhatsApp button works on every page
- [ ] `/sitemap.xml` and `/robots.txt` resolve
- [ ] Mobile layout checked (nav drawer, grids, RTL)

## Updating content later
Edit files → commit → push. Vercel auto-deploys.
| Change | File |
|---|---|
| Menu / prices | `data/menu.ts` |
| Offers / reviews | `data/offers.ts`, `data/reviews.ts` |
| Gallery | drop images in `public/gallery/` (auto-scanned) |
| Brand / WhatsApp | `config/brand.ts`, env vars |
