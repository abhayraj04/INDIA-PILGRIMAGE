# INDIA PILGRIMAGE — Vercel Deployment Checklist

## Pre-Deployment Verification
- [x] `npm test` passes (13/13)
- [x] Zero syntax errors across all backend & frontend JS modules
- [x] Zero missing local asset references (`/css/theme.css`, `/photo/hero-multifaith.jpg`)
- [x] Duplicate `views/photo/` directory (~33 MB) removed to slim serverless bundle
- [x] `vercel.json` includes `views/**`, `public/**`, `data/**`, `init/data.js`, `middleware/**`, `models/**`, `routes/**`, `services/**`
- [x] `api/index.js` exports Express `app` cleanly without calling `app.listen`
- [x] `.env` is ignored in `.gitignore`; `.env.example` contains placeholders only (zero real secrets)
- [x] `trust proxy` enabled for HTTPS secure cookies behind Vercel edge

## Required / Recommended Vercel Environment Variables
Configure under **Vercel Project Settings → Environment Variables**:

| Variable | Required? | Purpose |
|----------|-----------|---------|
| `MONGODB_URI` | Recommended (required for accounts/dashboard) | MongoDB Atlas URI for users, saved places, itineraries, and persistent sessions |
| `SESSION_SECRET` | Recommended | Strong random 32+ byte secret for signing `ip.sid` session cookies |
| `SITE_URL` | Recommended | `https://india-pilgrimage.vercel.app` (canonical URLs, OG tags, sitemap) |
| `GEMINI_API_KEY` | Optional | Enables live Google Gemini AI (`gemini-3.6-flash`) in Divya Yatra AI |
| `GEMINI_MODEL` | Optional | Override default Gemini model (`gemini-3.6-flash`) |
| `OPENAI_API_KEY` | Optional | Secondary live AI provider (`gpt-4o-mini`) |

## Post-Deployment Verification
- [ ] Visit `https://india-pilgrimage.vercel.app/` and confirm balanced multi-faith hero banner loads
- [ ] Check `/api/health` returns `{"status":"ok", ...}` (and `dbConnected: true` once `MONGODB_URI` is set)
- [ ] Check `/sitemap.xml` and `/robots.txt`
- [ ] Spot-check `/religions/hinduism`, `/religions/islam`, `/religions/sikhism`, `/religions/christianity`, `/religions/buddhism`, `/religions/jainism`, `/religions/other-traditions`
- [ ] Run a test Budget calculation and AI chat query on the live site
- [ ] Once `MONGODB_URI` is set, run `npm run seed` locally targeting Atlas (optional; enriches DB collection) and test `/signup`, `/login`, save destination, and `/dashboard`
- [ ] Inspect site on mobile viewport (375 px) and tablet (768 px)
