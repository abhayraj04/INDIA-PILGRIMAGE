# INDIA PILGRIMAGE — Production Architecture

## System Architecture

```
Browser / Mobile Client
        │  (HTTPS / Vercel Edge)
        ▼
   api/index.js ──► app.js (Express 5)
                     ├── Security & Perf (helmet + CSP, compression, trust proxy, express-rate-limit, session CSRF)
                     ├── Sessions (express-session + connect-mongo when MONGODB_URI is set)
                     ├── Auth (Passport.js + passport-local-mongoose)
                     ├── Feature Routers
                     │     ├── routes/religion.js   (/religions, /religions/:slug — 10 named traditions)
                     │     ├── routes/listing.js    (/listings, /listings/:slug, /search, /api/listings, /api/stats)
                     │     ├── routes/circuit.js    (/circuits, /circuits/:slug — 7 curated circuits)
                     │     ├── routes/budget.js     (/budget — single site, circuit, or ?distance= route)
                     │     ├── routes/ai.js         (/ai-guide, /api/ai-chat, /api/ai-itinerary)
                     │     ├── routes/user.js       (/signup, /login, /logout; /singup -> 301)
                     │     └── routes/dashboard.js  (/dashboard, /api/user/*)
                     ├── Core Services
                     │     ├── services/dataStore.js (Safe MongoDB + 500-place catalog merge)
                     │     └── services/aiService.js (Gemini 3.6 Flash -> OpenAI -> 500-place built-in engine)
                     ├── Data Modules (Single Source of Truth)
                     │     ├── data/religions.js    (10 named religions/traditions)
                     │     ├── data/circuits.js     (7 multi-stop circuits w/ coordinates)
                     │     ├── data/additions.js    (123 curated multi-faith places)
                     │     ├── data/expansion500.js (207 regional heritage places)
                     │     ├── data/catalog.js      (Unifier + composite dedupe + legacy image recovery = 500)
                     │     └── init/data.js         (Original 158 records preserved untouched)
                     └── Frontend Assets
                           ├── public/css/theme.css      (Ivory/Cream/Maroon/Saffron/Gold design system)
                           ├── public/css/motion.css     (60fps Ken Burns, motes, satin sheen, reveals)
                           ├── public/js/motion.js       (Parallax, counters, pointer shimmer, observer)
                           ├── public/js/trip-builder.js (Custom /planner + Recently Viewed + Search History)
                           └── public/photo/             (Multi-faith hero panorama + 11 recovered PNGs)
```

## Key Invariants
- **Zero record loss:** `mergeRecords()` preserves every unique MongoDB document and supplements curated additions cleanly.
- **No generic "Others":** All 10 traditions are named individually across DB enums, routes, nav, footer, filters, maps, AI, and SEO sitemap.
- **500 unique destinations**, `31` states/UTs, `17` heritage categories, `0` broken images.
- **Motion accessibility:** Fully respects `prefers-reduced-motion`.
