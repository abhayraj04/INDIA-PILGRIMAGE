# AIKYA

<p align="center">
  <img src="./public/assets/brand/aikya-logo-primary-dark.svg" alt="AIKYA — One Land. Many Faiths. One Journey." width="260" />
</p>

> **“One Land. Many Faiths. One Journey.”**

**AIKYA** celebrates unity, togetherness, and oneness — a production-ready multi-religion pilgrimage and sacred heritage platform for India covering **Hinduism**, **Islam & Sufism**, **Sikhism**, **Christianity**, **Buddhism**, **Jainism**, **Zoroastrianism (Parsi)**, **Judaism**, **Bahá'í Faith**, and **Interfaith & Universal** sanctuaries — every religion named equally with zero generic “Others” labels.

---

## Key Features

- **Balanced Multi-Faith Discovery (`/religions`, `/religions/:slug`)**: Dedicated pages for all **10 named traditions** with history, significance, flagship sites, etiquette guidelines, festivals, and travel tips.
- **Sacred Destination Explorer (`/listings`, `/listings/:slug`)**: **693** unique verified sacred destinations across **33** states/UTs and **17** heritage categories — balancing all 10 named traditions (`Hinduism: 135`, `Islam: 101`, `Sikhism: 92`, `Christianity: 85`, `Buddhism: 85`, `Jainism: 84`, `Judaism: 30`, `Zoroastrianism (Parsi): 28`, `Interfaith & Universal: 28`, `Bahá'í Faith: 25`), preserving every original record plus `data/additions.js`, `data/expansion500.js`, and `data/balanceExpansion.js`.
- **Global Location Engine (No City Lock-In)**: Pick any of **42 Indian cities** or use **current GPS location** (`navigator.geolocation`) from the navbar modal — dynamically powering homepage **"Closest Sacred Places"**, `/api/nearby`, Explorer **`Nearest to Me`** sorting & live road distance badges, Detail distance pills, Maps **Near Me** radius ring, Budget real Haversine round-trip origin km, and location-aware **Divya Yatra AI** recommendations.
- **7 Curated Pilgrimage Circuits (`/circuits`, `/circuits/:slug`)**: Himalayan Char Dham, Sacred Buddhist Circuit, Sikh Five Takhts, Sufi & Islamic Heritage, Jain Marble Tirthas, Christian Heritage Trail, and Parsi/Jewish/Bahá'í Harmony Trail — each with an interactive Leaflet route map.
- **Interactive Sacred Map (`/maps`)**: Colour-coded OpenStreetMap/Leaflet explorer across all **693** places with religion filters, **Near Me** GPS/city radius ring, **state filter**, **Map / List toggle**, circuit route overlays, marker popups, and Google Maps direction links.
- **Custom Multi-Stop Trip Builder (`/planner`)**: Mix stops from any combination of religions on a live map with Haversine distance estimates, interfaith starter routes, Budget pre-fill, AI itinerary link, Print/PDF, and Save to Dashboard.
- **Divya Yatra AI (`/ai-guide` + floating widget)**: Multi-faith conversational guide and structured Itinerary Builder powered server-side by **Google Gemini (`gemini-3.6-flash`)** or **OpenAI (`gpt-4o-mini`)**, with a truthful built-in multi-faith knowledge engine fallback.
- **Smart Budget Planner (`/budget`)**: Fixed & upgraded calculator supporting origin city, single destination or multi-stop circuit, travellers, duration, transport, accommodation (including Dharamshala/Sarai/Ashram), food (including Langar/Annadanam), local travel, contingency, itemized INR breakdown, visual ratio bar, and Save to Dashboard.
- **Accounts & Pilgrim Dashboard (`/signup`, `/login`, `/dashboard`)**: Passport.js authentication with password hashing, persistent MongoDB sessions via `connect-mongo`, CSRF protection, profile preferences, saved destinations, favourites, and saved itineraries/budgets.
- **Security & SEO**: Helmet security headers + CSP, rate limiting, CSRF tokens, compression, dynamic `/sitemap.xml`, `/robots.txt`, Open Graph tags, JSON-LD structured data, accessible skip link, and branded 404/500 pages.

---

## Tech Stack

- **Runtime / Server**: Node.js, Express 5
- **Templates & UI**: EJS, `ejs-mate`, custom editorial design system (`public/css/theme.css` — ivory, cream, deep maroon, saffron, gold), `Cormorant Garamond` + `Plus Jakarta Sans`
- **Maps**: Leaflet + OpenStreetMap
- **Database**: MongoDB with Mongoose 8 (plus resilient enriched catalog fallback)
- **Authentication & Sessions**: Passport.js, `passport-local-mongoose`, `express-session`, `connect-mongo`
- **Security**: `helmet`, `express-rate-limit`, session-backed CSRF tokens, `compression`
- **AI**: Google Gemini REST API (`GEMINI_API_KEY`) / OpenAI REST API (`OPENAI_API_KEY`) / Built-in Multi-Faith Knowledge Engine
- **Deployment**: Vercel Serverless (`api/index.js`, `vercel.json`)

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in optional credentials:
   ```env
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/visit?retryWrites=true&w=majority
   SESSION_SECRET=your_long_random_secret
   GEMINI_API_KEY=your_gemini_api_key
   SITE_URL=http://localhost:8080
   ```
3. *(Optional)* Seed MongoDB with the enriched 165-site catalog:
   ```bash
   npm run seed
   ```
4. Start the app:
   ```bash
   npm start
   ```
   Open [http://localhost:8080](http://localhost:8080).

5. Run automated smoke tests:
   ```bash
   npm test
   ```

---

## Documentation Index

- [`DATA_INTEGRITY_REPORT.md`](./DATA_INTEGRITY_REPORT.md) — Forensic investigation of the ~1,800-place report, backups, and exact 500-place verification
- [`PROJECT_AUDIT.md`](./PROJECT_AUDIT.md) — Initial codebase, data, security, and deployment audit
- [`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) — Phased execution blueprint
- [`PROJECT_ARCHITECTURE.md`](./PROJECT_ARCHITECTURE.md) — System design, data layer, security, and routing map
- [`TESTING_REPORT.md`](./TESTING_REPORT.md) — Automated verification results and known environment limits
- [`DEPLOYMENT_CHECKLIST.md`](./DEPLOYMENT_CHECKLIST.md) — Pre-flight and Vercel configuration checklist
- [`PRODUCTION_READINESS_REPORT.md`](./PRODUCTION_READINESS_REPORT.md) — Final readiness scorecard and required external secrets
