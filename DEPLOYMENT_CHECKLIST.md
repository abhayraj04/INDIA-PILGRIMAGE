# INDIA PILGRIMAGE — Vercel Deployment Checklist

- [x] `backups/` created locally and ignored in `.gitignore`
- [x] `npm test` passes (**14/14**, incl. 500-place pagination walk across all 21 pages)
- [x] Zero JS syntax errors & zero missing local assets across 14 rendered pages
- [x] Duplicate `views/photo/` (~33 MB) removed; 11 authentic legacy photos recovered in `public/photo/legacy/`
- [x] `vercel.json` includes `views/**`, `public/**`, `data/**`, `init/data.js`, `middleware/**`, `models/**`, `routes/**`, `services/**`
- [x] `api/index.js` exports Express app cleanly; `trust proxy` enabled
- [x] Live probe verified `https://india-pilgrimage.vercel.app/api/health` returns `HTTP 200` with `totalUniquePlaces: 500`

### Owner Actions in Vercel Project Settings → Environment Variables
- [ ] Set `MONGODB_URI` (MongoDB Atlas connection string — required for live accounts, saved places & persistent sessions; currently `dbConnected: false` on live Vercel)
- [ ] Set `SESSION_SECRET` (strong random 32+ byte hex string)
- [ ] Set `SITE_URL` (`https://india-pilgrimage.vercel.app`)
- [ ] Optional: set `GEMINI_API_KEY` (default model `gemini-3.6-flash`) and/or `OPENAI_API_KEY`
- [ ] Optional: run `npm run seed` against Atlas once `MONGODB_URI` is configured
- [ ] Verify `/signup`, `/login`, `/dashboard`, and AI chat on live production after adding env vars
