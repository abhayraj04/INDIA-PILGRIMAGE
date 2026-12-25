# INDIA PILGRIMAGE — System Architecture

## 1. High-Level Overview

```
Browser / Mobile Client
        │
        ▼  (HTTPS / Vercel Edge)
   api/index.js  ──►  app.js (Express 5)
                         ├── Security Middleware (helmet, compression, trust proxy, rate limit, CSRF)
                         ├── Session Layer (express-session + connect-mongo when MONGODB_URI is set)
                         ├── Auth Layer (Passport.js + passport-local-mongoose)
                         ├── Routers
                         │     ├── routes/religion.js   (/religions, /religions/:slug)
                         │     ├── routes/listing.js    (/listings, /listings/:id, /search, /api/listings)
                         │     ├── routes/circuit.js    (/circuits, /circuits/:slug)
                         │     ├── routes/budget.js     (/budget)
                         │     ├── routes/ai.js         (/ai-guide, /api/ai-chat, /api/ai-itinerary)
                         │     ├── routes/user.js       (/signup, /login, /logout)
                         │     └── routes/dashboard.js  (/dashboard, /api/user/*)
                         ├── Services
                         │     ├── services/dataStore.js  (MongoDB + enriched catalog fallback)
                         │     └── services/aiService.js  (Gemini -> OpenAI -> Built-in Engine)
                         └── Data Layer
                               ├── models/listing.js, models/user.js, models/itinerary.js
                               ├── data/religions.js   (7 equal tradition guides)
                               ├── data/circuits.js    (7 multi-stop circuits w/ coordinates)
                               └── data/catalog.js     (165 deduplicated, enriched sites)
```

## 2. Key Architectural Decisions

1. **Multi-Faith Equality by Design**: All 7 traditions (`Hinduism`, `Islam`, `Sikhism`, `Christianity`, `Buddhism`, `Jainism`, `Other Traditions`) flow from a single source of truth (`data/religions.js`), powering navigation, homepage cards, religion pages, explorer filters, etiquette guide, festivals calendar, AI prompts, and map markers.
2. **Resilient Dual-Mode Storage**: `services/dataStore.js` queries MongoDB whenever connected (`readyState === 1`) and seamlessly falls back to the cleaned, enriched `CATALOG` (165 sites) if no database is configured — ensuring zero downtime or blank pages on fresh deployments.
3. **Serverless-Friendly Sessions**: `connect-mongo` is enabled explicitly when `MONGODB_URI` / `MONGO_URL` is configured, using `serverSelectionTimeoutMS: 3500` so cold starts never hang.
4. **Unified Design System**: `public/css/theme.css` establishes reusable design tokens (`--ivory`, `--cream`, `--maroon`, `--saffron`, `--gold`) with `Cormorant Garamond` display typography and `Plus Jakarta Sans` UI typography across every template.
5. **Security-in-Depth**:
   - `helmet` CSP tuned for OpenStreetMap tiles, jsDelivr/unpkg CDNs, and Google Fonts.
   - `express-rate-limit` on `/api`, `/api/ai-*`, and auth routes.
   - Session-backed timing-safe CSRF token verification on state-changing requests.
   - `passport-local-mongoose` salted password hashing.
   - XSS-safe escaping in AI markdown renderers and map popups.
   - Non-leaking production error handler.
6. **Bundle Optimization**: Removed duplicate `views/photo/` directory (~33 MB) while retaining `public/photo/` including the new 618 KB balanced multi-faith hero panorama (`hero-multifaith.jpg`).
