# INDIA PILGRIMAGE — Data Integrity & Investigation Report

**Audit Date:** 2026-12-26  
**Status:** Verified — **0 records deleted, overwritten, or lost**

---

## 1. Investigation Findings: Where Are the "~1,800 Places"?

A complete forensic inspection was performed across:
1. Repository files (`init/data.js`, `data/catalog.js`, all routes/models/views)
2. All git history, branches, tags, and stashes (`25431fb` initial commit through `eaab068`)
3. Local MongoDB (`mongodb://127.0.0.1:27017` — **all** databases and collections)
4. Sibling folder `C:\Users\abhay\OneDrive\Desktop\abhay\abhay\project pilgrim` (`a.json` + 5 regional HTML files + image subfolders)
5. User `Desktop`, `Downloads`, and `Documents` folders for any larger `.json`/`.csv`/`.xlsx`/`.sql`/`.bson` files

### Actual Measured Source Counts

| Source | File Size | Line Count | Object / Record Count | Unique Places |
|--------|-----------|------------|----------------------|---------------|
| `init/data.js` | 94,495 bytes | **1,746 lines** | **158 objects** | **155** (3 true duplicates) |
| Sibling `project pilgrim/a.json` | 137,177 bytes | **1,752 lines** | **158 objects** (4 concatenated JSON arrays; 1 malformed boundary) | **155** (0 titles missing from `init/data.js`) |
| Local MongoDB `visit.listings` | — | — | **158 documents** | **155** (100% match to `init/data.js`) |
| Local MongoDB `visit.users` | — | — | **17 users** | Untouched |
| Sibling `project pilgrim/{north,south,east,west,central}.html` | 132 KB | — | 167 HTML cards | **+3 genuinely extra places** not in `init/data.js` |

### Key Conclusion
**No 1,800-record dataset exists anywhere in this repository, git history, local MongoDB, or sibling project folders.** The figure ~1,800 matches the **line count** of `init/data.js` (**1,746 lines**) and `project pilgrim/a.json` (**1,752 lines**), each of which stores **158 destination objects**. If you have a separate external CSV/JSON/Atlas dump with ~1,800 records stored elsewhere, importing it into MongoDB Atlas (`listings` collection) will work immediately with this app's server-side pagination, `limit=all`, indexing, and religion/state/category filters.

---

## 2. Backups Created Before Any Changes

Stored locally (excluded from git via `.gitignore`):
- `backups/init-data-backup-158.json` — full snapshot of original `init/data.js` (158 records)
- `backups/mongodb-visit-listings-backup.json` — full read-only snapshot of local MongoDB `visit.listings` (158 documents)

Neither `init/data.js` nor local MongoDB (`visit.listings` / `visit.users`) was deleted, reset, or overwritten.

---

## 3. Real Root Causes Found & Fixed

1. **Title-Only Deduplication Silently Dropped 2 Distinct Shrines**:
   - `St. Joseph’s Cathedral` appeared twice: **Lucknow, Uttar Pradesh** and **Madhya Pradesh** (two distinct cathedrals).
   - `Gurudwara Singh Sabha` appeared twice: **Chennai, Tamil Nadu** and **Bhopal, Madhya Pradesh** (two distinct gurdwaras).
   - **Fix**: Switched to composite `(title + state)` deduplication and unique slugs (`st-josephs-cathedral-madhya-pradesh`, `gurudwara-singh-sabha-madhya-pradesh`). True exact duplicates removed from display only: 3 (`Sonagiri`, `Khajuraho Temples`, `Sanchi Stupa`).
2. **DB-Override Bug Hid 12 Flagship & 3 Recovered Sites When MongoDB Was Connected**:
   - Earlier `services/dataStore.js` returned *only* raw MongoDB documents whenever connected, hiding newly added flagship shrines across all 7 faiths (`Ayodhya`, `Rameswaram`, `Nizamuddin Dargah`, `Hazur Sahib`, `Damdama Sahib`, `San Thome Basilica`, `Dilwara Temples`, `Lotus Temple`, `Paradesi Synagogue`, `Udvada Atash Behram`, `Magen David`, `Keneseth Eliyahoo`) and 3 recovered sibling HTML sites (`Hazrat Tawakkal Mastan Dargah`, `Sher Khan Dargah`, `Gurudwara Assam`).
   - **Fix**: `mergeRecords()` now preserves **every unique MongoDB record** (keeping its real 24-hex `_id`) and safely supplements any missing curated/recovered destinations.
3. **11 Missing Relative Image Paths Recovered From Sibling Folder**:
   - Copied all 11 original PNG files (`west/wimage copy 7.png` + `central/cimage*.png`) safely into `public/photo/legacy/` and mapped them in `data/catalog.js` so Central/West India sites show their real authentic photographs.
4. **Explorer Pagination Illusion & Missing Stats**:
   - Previously `/listings` defaulted to `limit=24` without a `Show All` toggle, per-page selector, category filter, or state-wise/religion-wise summary stats.
   - **Fix**: Added live **Total Unique**, **Religion-wise counts**, **Top States**, **Category filter**, **City filter**, **Per-page selector (`24 / 48 / 96 / Show All`)**, crisp range indicator (`Showing 1–24 of 170`), and a `Show All` shortcut.
5. **Map API Cap (`limit=200`) Removed**:
   - Changed `/maps` to fetch `/api/listings?limit=all` so future larger Atlas datasets (including 1,800+ records) render without arbitrary truncation.

---

## 4. Before-and-After Synchronized Counts

| Metric | Before | After (Offline Catalog) | After (Live MongoDB + Catalog) |
|--------|--------|------------------------|--------------------------------|
| Raw `init/data.js` records | 158 | 158 (untouched) | 158 (untouched) |
| Raw MongoDB `visit.listings` | 158 | N/A | 158 (untouched) |
| MongoDB `visit.users` | 17 | N/A | 17 (untouched) |
| Distinct shrines lost to title-only dedupe | 2 | **0** | **0** |
| True duplicate rows merged cleanly | 0–5 | 3 | 3 |
| Recovered from sibling `project pilgrim/*.html` | 0 | **+3** | **+3** |
| Curated multi-faith flagship additions | 0 | **+12** | **+12** |
| **Total Unique Displayed Destinations** | 153 / 158 | **170** | **170 (100% synced)** |
| Real 24-hex MongoDB `_id`s retained | — | — | **155** |
| Recovered authentic local photos | 0 / 11 | **11 / 11** | **11 / 11** |

### Verified Religion-Wise Counts — After Expansion (260 Unique Destinations)

| Tradition | Original Unique | Flagship + Recovered | Added (`data/additions.js`) | Final Total |
|-----------|----------------:|---------------------:|----------------------------:|------------:|
| Hinduism | 53 | +2 | +16 | **71** |
| Islam & Sufism | 22 | +3 | +14 | **39** |
| Sikhism | 22 | +3 | +12 | **37** |
| Buddhism | 23 | 0 | +12 | **35** |
| Jainism | 19 | +1 | +12 | **32** |
| Christianity | 16 | +1 | +12 | **29** |
| Other Traditions (Parsi/Zoroastrian, Jewish, Bahá'í, Interfaith) | 0 | +5 | +12 | **17** |
| **Total Unique (Offline & Live MongoDB Synced)** | **155** | **+15** | **+90** | **260** |

*All 260 destinations verified across 29 states/UTs and 17 categories, `0` broken images, `155` real MongoDB 24-hex `_id`s retained untouched, and `visit.users` (17 users) untouched.*

### Automated Verification
- `npm test`: **14 / 14 passed** (including `/api/stats`, `limit=all` returning all 260 records, category filter, recovered legacy photo loading, disambiguated shrines, and newly added multi-faith landmarks).
- Live read-only MongoDB merge verification: **260 unique places** (`rawDbCount: 158`, `155` real MongoDB `_id`s preserved, `0` bad images).
