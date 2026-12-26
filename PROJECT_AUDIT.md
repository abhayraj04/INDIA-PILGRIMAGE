# INDIA PILGRIMAGE — Project Audit Report

> **Note (Post-Remediation Update):** Every critical bug listed below has since been resolved, verified (`14/14` tests passing), and deployed to `https://india-pilgrimage.vercel.app` (serving **500 unique destinations** across **10 named religions**). See `DATA_INTEGRITY_REPORT.md`, `TESTING_REPORT.md`, and `PRODUCTION_READINESS_REPORT.md` for current verified status.

**Audit Date:** 2026-12-26  
**Repository:** `https://github.com/abhayraj04/INDIA-PILGRIMAGE`  
**Live Deployment:** `https://india-pilgrimage.vercel.app`  
**Stack:** Node.js `v24.11.1`, Express `^5.1.0`, EJS `^3.1.10` (`ejs-mate`), Mongoose `^8.19.3`, Passport `^0.7.0` (`passport-local-mongoose`), Vercel Serverless (`@vercel/node`)

---

## 1. Executive Summary

The existing INDIA PILGRIMAGE repository has a solid foundational Express 5 + EJS + MongoDB architecture with 158 raw entries in `init/data.js`, a working Vercel entry point (`api/index.js`), and an initial Divya Yatra AI companion (`routes/ai.js`, `services/aiService.js`). However, a full code-level audit reveals **significant gaps in multi-religion representation, visual cohesion, security, data quality, authentication, maps, pilgrimage circuits, SEO, testing, and serverless reliability**.

---

## 2. File & Architecture Inventory

| Area | Files | Current Status |
|------|-------|----------------|
| Entry & Serverless | `app.js`, `api/index.js`, `vercel.json` | Functional, but lacks security headers, rate limiting, CSRF, persistent sessions, sitemap/robots, proper 404/500 templates |
| Models | `models/listing.js`, `models/user.js` | Minimal schemas; `Listing` lacks `slug`, `state`, `city`, `region`, `coordinates`, `history`, `significance`, `etiquette`, `circuits`, `gallery`; `User` lacks `displayName`, `savedDestinations`, `favorites`, `savedItineraries`, `createdAt`, `updatedAt` |
| Data | `init/data.js`, `init/index.js` | 158 items; 5 duplicate titles; 12 missing/broken local paths; mislabelled image (Lucknow St. Joseph's Cathedral used a Hanoi photo); missing key sites (`Ayodhya`, `Rameswaram`, `Nizamuddin Dargah`, `Hazur Sahib`, `Lotus Temple`, `Paradesi Synagogue`, `Udvada Atash Behram`) |
| Routes | `routes/user.js`, `routes/budget.js`, `routes/ai.js`, `routes/listing.js` (empty) | `/singup` typo, no `/logout`, no profile/dashboard, no flash/validation messages, no `/religions/:slug`, no `/circuits`, no `/maps`, no saved destinations/itineraries APIs |
| AI Service | `services/aiService.js` | Calls deprecated/retired Gemini models (`gemini-1.5-flash`, `gemini-2.0-flash`, `gemini-1.5-pro`); system prompt & offline responses skew Hindu-centric; no request timeout, no input sanitization/length cap, no rate limiting |
| Views & CSS | `views/**`, `public/css/home.css`, `public/css/style.css` | Clashing styles (orange body, brown navbar, Tailwind-ish purple/green pages vs legacy CSS); fixed desktop widths; duplicate `views/photo/` directory (~33 MB) mirroring `public/photo/`; broken `budget.ejs` JavaScript |
| Dependencies | `package.json` | Missing `helmet`, `express-rate-limit`, `connect-mongo`, `compression` |
| Deployment | `vercel.json`, `.env.example` | `vercel.json` bundles `views/**` including duplicate `views/photo/` (~33 MB extra); uses legacy `builds`/`routes`; no `models/**` explicitly listed in `includeFiles` (relied on trace); in-memory sessions break across serverless instances |

---

## 3. Critical Bugs Found

1. **CRITICAL — Budget Planner Runtime Crash (`views/budget.ejs` lines 70–74):**  
   `const days = Number(days.value);` triggers a JavaScript Temporal Dead Zone `ReferenceError: Cannot access 'days' before initialization` on every form submit. Same bug affects `travelers`, `travelMode`, `stayType`, and `foodType`. Calculation never executes.
2. **CRITICAL — Authentication Broken/Incomplete (`routes/user.js`):**
   - Route typo: `/singup` instead of `/signup`.
   - No `/logout` route.
   - When DB is offline or login fails, redirects silently to `/listings` or `/login` with zero feedback.
   - No user profile, dashboard, saved places, favorites, or saved itineraries.
   - Hardcoded fallback session secret `"mybadsecrets"` and no `secure`/`sameSite` cookie attributes, no MongoDB session store for Vercel serverless persistence.
   - Note: `req.login` does not protect against open redirect or CSRF; `saveUninitialized: true` creates unnecessary empty sessions.
3. **CRITICAL — Deprecated Gemini Models (`services/aiService.js`):**  
   Uses `gemini-1.5-flash`, `gemini-2.0-flash`, and `gemini-1.5-pro`. Needs upgrade to current active Gemini models (default `gemini-3.6-flash` with `GEMINI_MODEL` env override) plus request timeouts and strict factual/non-fabrication instructions.
4. **HIGH — Data Quality & Missing Religions (`init/data.js`):**
   - 5 duplicate titles: `Khajuraho Temples`, `St. Joseph’s Cathedral`, `Gurudwara Singh Sabha`, `Sonagiri`, `Sanchi Stupa`.
   - 12 broken/missing images (`""` for St. Anne’s Church; nonexistent `west/wimage copy 7.png` and `central/cimage*.png` paths).
   - Wrong location image on `St. Joseph’s Cathedral` (pointed to a Hanoi cathedral photo).
   - Missing required flagship sites:
     - Hinduism: `Ayodhya (Ram Janmabhoomi)`, `Rameswaram (Ramanathaswamy Temple)`
     - Islam: `Hazrat Nizamuddin Dargah`
     - Sikhism: `Takht Sri Hazur Sahib`
     - Other traditions (0 entries currently!): **Parsi/Zoroastrian** (`Udvada Iranshah Atash Behram`, `Dadyseth Atash Behram`), **Jewish** (`Paradesi Synagogue, Kochi`, `Magen David Synagogue, Kolkata`), **Bahá'í** (`Lotus Temple, New Delhi`).
5. **HIGH — Unequal Multi-Faith Representation:**
   - Existing `detectFaith()` defaults everything unmatched to `'Hinduism'` and misses `Other` traditions (`Jewish`, `Parsi/Zoroastrian`, `Bahá'í`).
   - AI fallback engine (`getBuiltInResponse`) covers 7 topics — 6 Hindu + 1 Sikh, 0 Islam, 0 Christianity, 0 Buddhism, 0 Jainism, 0 Jewish/Parsi/Bahá'í.
   - Homepage `views/listings/home.ejs` hero and branding visually emphasize generic/Hindu-leaning imagery instead of balanced multi-faith heritage.
   - `views/listings/show.ejs` has non-working `"About this place"` (`href="#"`) and `"Book for Guide"` (no handler) buttons.
6. **HIGH — Security Gaps (`app.js`):**
   - No security headers (`helmet`), no CSP, no `X-Content-Type-Options` / `X-Frame-Options` / `Referrer-Policy`.
   - No rate limiting on `/login`, `/signup`, `/api/ai-chat`, `/api/ai-itinerary`.
   - No CSRF token protection for state-changing POST/DELETE forms & API calls.
   - Raw error message echoed in `500` handler (`Server Error: ${err.message}`), leaking internals.
   - No `trust proxy` configuration for Vercel HTTPS cookies.
   - `express.static` serves unoptimized 3+ MB PNG files with no cache headers and no compression.
7. **MEDIUM — Missing Core Platform Features:**
   - No dedicated religion discovery pages (`/religions`, `/religions/:slug`).
   - No destination explorer with combined search, religion, state, city, and sort filters.
   - No pilgrimage circuits module (`/circuits`, `/circuits/:slug`) with multi-stop journey planning.
   - No interactive maps (Leaflet / OpenStreetMap with markers, nearby sites, circuit route polylines, Google Maps navigation links).
   - No user dashboard (`/dashboard`) with saved destinations, favorites, saved itineraries, profile editing.
   - No SEO basics: meta descriptions, Open Graph tags, canonical URLs, JSON-LD structured data, `/sitemap.xml`, `/robots.txt`.
   - Duplicate `views/photo/` folder wastes ~33 MB in git & Vercel bundle.
8. **MEDIUM — Incomplete Files / Legacy Clutter:**
   - `routes/listing.js` is empty (0 bytes).
   - `views/listings/show.ejs` links to dead `#` anchor and unhooked buttons.
   - `views/users/login.ejs` has unclosed/extra quote typo (`class="btn btn-outline-info""`) and placeholder link.
   - `views/users/singup.ejs` typo filename and fixed footer overlapping form.
   - Multiple conflicting CSS rules between `public/css/style.css`, `public/css/home.css`, inline `<style>` tags across views, and `bootstrap`.

---

## 4. Strengths to Preserve

- Clean Express 5 + EJS + `ejs-mate` + Mongoose 8 stack.
- Working Vercel serverless export pattern (`api/index.js` -> `module.exports = app`).
- Resilient offline fallback strategy when MongoDB or AI API keys are absent.
- Existing 158 curated destination starting base in `init/data.js` (to be cleaned, deduplicated, enriched, and expanded — not discarded).
- Working `/festivals` and `/etiquette` concepts (to be restyled into the cohesive ivory/maroon/saffron/gold design system and expanded to cover Parsi, Jewish, and Bahá'í traditions equally).
- Working Divya Yatra AI architecture supporting Gemini, OpenAI, and offline fallback.
