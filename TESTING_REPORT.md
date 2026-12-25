# INDIA PILGRIMAGE — Testing Report

**Date:** 2026-12-26  
**Command:** `npm test` (`tests/smoke.test.js`) + `node -c` syntax verification + rendered inline JS/asset verifier  
**Node Version:** `v24.11.1`

---

## 1. Automated Test Results

| Test Suite | Status | Notes |
|-----------|--------|-------|
| JS Syntax Check (21 source files) | **PASS** | Zero syntax errors |
| Homepage (tagline, headline, hero image, security headers) | **PASS** | `x-content-type-options: nosniff` verified |
| Religions hub & all 7 religion pages | **PASS** | `hinduism`, `islam`, `sikhism`, `christianity`, `buddhism`, `jainism`, `other-traditions` |
| Destination Explorer filters/search/sort/pagination | **PASS** | Verified combined `state=Kerala&q=Synagogue`, `religion=islam`, `sort=name-asc&page=2` |
| Flagship Destination Detail pages (all 7 traditions) | **PASS** | 10 flagship slugs verified including Lotus Temple, Paradesi Synagogue, Udvada, Ajmer Sharif, Golden Temple, Bom Jesus, Mahabodhi, Palitana, Ayodhya, Kedarnath |
| `/api/listings` JSON API | **PASS** | 165 unique items, all with valid `coordinates.lat/lng` |
| All 7 Pilgrimage Circuits | **PASS** | Includes route map container on each page |
| Maps, Festivals, Etiquette, Budget, AI Guide, Search, Login, Signup | **PASS** | All return HTTP 200 |
| Legacy `/singup` redirect | **PASS** | Returns `301 -> /signup` |
| Protected `/dashboard` route | **PASS** | Redirects unauthenticated visitors `302 -> /login` |
| `/api/health`, `/robots.txt`, `/sitemap.xml` | **PASS** | Valid JSON health, robots sitemap directive, XML urlset |
| Divya Yatra AI CSRF + Validation + Multi-Faith Replies | **PASS** | Rejects missing CSRF with `403`, rejects blank input with `400`, answers Islam/Other/Jainism queries & itinerary generation with `200` |
| Protected Save API (`/api/user/toggle-save`) | **PASS** | Returns `401` when signed out |
| Branded 404 Page & API 404 JSON | **PASS** | Returns `404` cleanly |
| Rendered Inline `<script>` Syntax & Local Asset Check | **PASS** | 13 pages checked: `badScripts: 0`, `badAssets: 0` |

**Result:** **13 / 13 automated test suites passed.**

---

## 2. Bugs Caught & Fixed During Testing

1. **`connect-mongo` v6 Export Change**: `MongoStore.create is not a function` — fixed by supporting named export `{ MongoStore }`.
2. **`express-rate-limit` v8 Deprecation Warning**: switched to named export `{ rateLimit }`.
3. **Unreachable Local MongoDB Blocking First Request**: gated `MongoStore` on explicit `MONGODB_URI`/`MONGO_URL` with `serverSelectionTimeoutMS: 3500` so offline local runs respond immediately instead of timing out.
4. **Apostrophe Slugification Bug**: `Bahá'í` slugified to `baha-i` instead of `bahai` — fixed in `data/catalog.js` by stripping apostrophes before hyphenating.
5. **Budget Planner Critical Crash**: fixed TDZ `ReferenceError: Cannot access 'days' before initialization` in the legacy `views/budget.ejs`.

---

## 3. Items Not Live-Tested in This Environment

Because no live `.env` credentials (`MONGODB_URI`, `GEMINI_API_KEY`, `OPENAI_API_KEY`) or local MongoDB daemon are available inside this sandbox:
- **Live MongoDB Atlas user registration, login persistence, saved destinations/itineraries CRUD** should be verified after setting `MONGODB_URI` in Vercel or local `.env`.
- **Live Gemini / OpenAI API responses** should be verified after setting `GEMINI_API_KEY` or `OPENAI_API_KEY`.
- **External third-party image CDN availability** and **real mobile device / cross-browser visual QA** should be checked post-deploy against `https://india-pilgrimage.vercel.app`.
