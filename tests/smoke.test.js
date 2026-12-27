// tests/smoke.test.js
// Automated end-to-end verification suite for INDIA PILGRIMAGE.
// Tests all pages, all 7 religion routes, explorer filters, circuits, maps, SEO,
// AI chat/itinerary/validation, CSRF enforcement, protected dashboard, security headers, and 404 handling.

const http = require("http");
const assert = require("assert");
const app = require("../app");

function request(server, path, opts = {}) {
    return new Promise((resolve, reject) => {
        const addr = server.address();
        const reqOpts = {
            hostname: "127.0.0.1",
            port: addr.port,
            path,
            method: opts.method || "GET",
            headers: opts.headers || {}
        };
        const req = http.request(reqOpts, (res) => {
            let body = "";
            res.on("data", chunk => (body += chunk));
            res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
        });
        req.on("error", reject);
        if (opts.body) req.write(opts.body);
        req.end();
    });
}

function extractCookieAndCsrf(res) {
    const rawCookies = res.headers["set-cookie"] || [];
    const cookie = rawCookies.map(c => c.split(";")[0]).join("; ");
    const match = res.body.match(/<meta name="csrf-token" content="([^"]+)"/);
    return { cookie, csrf: match ? match[1] : "" };
}

async function runTests() {
    const server = await new Promise(resolve => {
        const s = app.listen(0, "127.0.0.1", () => resolve(s));
    });

    const results = [];
    async function test(name, fn) {
        try {
            await fn();
            results.push({ name, ok: true });
            console.log(`PASS  ${name}`);
        } catch (err) {
            results.push({ name, ok: false, error: err.message });
            console.error(`FAIL  ${name}: ${err.message}`);
        }
    }

    try {
        await test("Homepage renders with AIKYA brand identity, logo, tagline, and multi-faith hero", async () => {
            const res = await request(server, "/");
            assert.strictEqual(res.status, 200);
            assert.ok(res.body.includes("AIKYA"));
            assert.ok(res.body.includes("One Land. Many Faiths. One Journey."));
            assert.ok(res.body.includes("/assets/brand/aikya-wordmark-compact-light.svg"));
            assert.ok(res.body.includes("/assets/brand/aikya-logo-primary-light.svg"));
            assert.ok(res.body.includes("/assets/brand/aikya-favicon.svg"));
            assert.ok(res.body.includes("Discover India's Sacred Heritage"));
            assert.ok(res.body.includes("/photo/hero-multifaith.jpg"));
            assert.ok(res.headers["x-content-type-options"] === "nosniff");

            for (const asset of [
                "/assets/brand/aikya-favicon.svg",
                "/assets/brand/aikya-favicon-32.png",
                "/assets/brand/aikya-logo-horizontal-light.svg",
                "/assets/brand/aikya-logo-primary-dark.png",
                "/assets/brand/aikya-og-card.png"
            ]) {
                const aRes = await request(server, asset);
                assert.strictEqual(aRes.status, 200, `Brand asset missing: ${asset}`);
            }
        });

        await test("Religions index & all 10 named religion pages return 200 (and legacy redirect works)", async () => {
            const idx = await request(server, "/religions");
            assert.strictEqual(idx.status, 200);
            assert.ok(!idx.body.includes(">Other Traditions<"), "Should name every religion instead of Other Traditions");
            const slugs = ["hinduism", "islam", "sikhism", "christianity", "buddhism", "jainism", "zoroastrianism", "judaism", "bahai", "interfaith"];
            for (const slug of slugs) {
                const res = await request(server, `/religions/${slug}`);
                assert.strictEqual(res.status, 200, `Religion ${slug} returned ${res.status}`);
            }
            const legacy = await request(server, "/religions/other-traditions");
            assert.strictEqual(legacy.status, 301);
            assert.strictEqual(legacy.headers.location, "/religions");
        });

        await test("Destination Explorer supports search, religion, state, sort, pagination", async () => {
            const r1 = await request(server, "/listings");
            assert.strictEqual(r1.status, 200);
            const r2 = await request(server, "/listings?religion=islam");
            assert.strictEqual(r2.status, 200);
            assert.ok(r2.body.includes("Ajmer Sharif"));
            const r3 = await request(server, "/listings?state=Kerala&q=Synagogue");
            assert.strictEqual(r3.status, 200);
            assert.ok(r3.body.includes("Paradesi Synagogue"));
            const r4 = await request(server, "/listings?sort=name-asc&page=2");
            assert.strictEqual(r4.status, 200);
        });

        await test("Destination detail page renders flagship sites for every tradition", async () => {
            const slugs = [
                "kedarnath",
                "ayodhya-shri-ram-janmabhoomi",
                "ajmer-sharif-dargah",
                "golden-temple-harmandir-sahib",
                "basilica-of-bom-jesus",
                "mahabodhi-temple-bodh-gaya",
                "palitana",
                "lotus-temple-bahai-house-of-worship",
                "paradesi-synagogue-kochi",
                "iranshah-atash-behram-udvada"
            ];
            for (const s of slugs) {
                const res = await request(server, `/listings/${s}`);
                assert.strictEqual(res.status, 200, `Detail ${s} returned ${res.status}`);
                assert.ok(res.body.includes("detailMap"));
            }
        });

        await test("JSON API /api/listings returns enriched coordinates & faith metadata", async () => {
            const res = await request(server, "/api/listings?limit=200");
            assert.strictEqual(res.status, 200);
            const json = JSON.parse(res.body);
            assert.strictEqual(json.success, true);
            assert.ok(json.items.length >= 150);
            assert.ok(json.items.every(i => i.coordinates && i.coordinates.lat != null && i.coordinates.lng != null));
        });

        await test("All 7 Pilgrimage Circuits render with route maps", async () => {
            const idx = await request(server, "/circuits");
            assert.strictEqual(idx.status, 200);
            const slugs = [
                "char-dham-yatra",
                "buddhist-circuit",
                "sikh-takht-circuit",
                "sufi-heritage-circuit",
                "jain-tirtha-circuit",
                "christian-heritage-circuit",
                "sacred-harmony-circuit"
            ];
            for (const s of slugs) {
                const res = await request(server, `/circuits/${s}`);
                assert.strictEqual(res.status, 200, `Circuit ${s} returned ${res.status}`);
                assert.ok(res.body.includes("circuitMap"));
            }
        });

        await test("Maps, Festivals, Etiquette, Budget, AI Guide, Search, Auth pages return 200", async () => {
            const paths = [
                "/unity",
                "/maps",
                "/planner",
                "/festivals",
                "/etiquette",
                "/budget",
                "/budget?circuit=buddhist-circuit",
                "/budget?distance=640",
                "/ai-guide",
                "/search?query=Golden+Temple",
                "/login",
                "/signup"
            ];
            for (const p of paths) {
                const res = await request(server, p);
                assert.strictEqual(res.status, 200, `${p} returned ${res.status}`);
            }
        });

        await test("Legacy /singup redirects cleanly to /signup", async () => {
            const res = await request(server, "/singup");
            assert.strictEqual(res.status, 301);
            assert.strictEqual(res.headers.location, "/signup");
        });

        await test("Protected /dashboard redirects unauthenticated users to /login", async () => {
            const res = await request(server, "/dashboard");
            assert.strictEqual(res.status, 302);
            assert.strictEqual(res.headers.location, "/login");
        });

        await test("Health endpoint, robots.txt, and dynamic sitemap.xml work", async () => {
            const health = await request(server, "/api/health");
            assert.strictEqual(health.status, 200);
            assert.strictEqual(JSON.parse(health.body).status, "ok");

            const robots = await request(server, "/robots.txt");
            assert.strictEqual(robots.status, 200);
            assert.ok(robots.body.includes("Sitemap:"));

            const sitemap = await request(server, "/sitemap.xml");
            assert.strictEqual(sitemap.status, 200);
            assert.ok(sitemap.body.includes("<urlset"));
            assert.ok(sitemap.body.includes("/religions/zoroastrianism"));
            assert.ok(sitemap.body.includes("/religions/judaism"));
            assert.ok(sitemap.body.includes("/religions/bahai"));
            assert.ok(sitemap.body.includes("/religions/interfaith"));
            assert.ok(sitemap.body.includes("/unity"));
        });

        await test("Divya Yatra AI enforces CSRF when session exists and returns balanced answers", async () => {
            const page = await request(server, "/ai-guide");
            const { cookie, csrf } = extractCookieAndCsrf(page);
            assert.ok(csrf.length > 10, "CSRF token should be issued");

            // Missing CSRF token should be rejected with 403
            const bad = await request(server, "/api/ai-chat", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Cookie": cookie },
                body: JSON.stringify({ message: "Ajmer Sharif" })
            });
            assert.strictEqual(bad.status, 403, `Expected 403 without CSRF, got ${bad.status}`);

            // Valid CSRF token should succeed for Islam, Sikhism, Other Traditions, and state/category NL search
            for (const q of ["Ajmer Sharif Dargah", "Lotus Temple Delhi", "Palitana Jain etiquette", "churches in Kerala", "synagogues in India"]) {
                const ok = await request(server, "/api/ai-chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Cookie": cookie, "X-CSRF-Token": csrf },
                    body: JSON.stringify({ message: q })
                });
                assert.strictEqual(ok.status, 200, `AI chat failed for "${q}": ${ok.status}`);
                const data = JSON.parse(ok.body);
                assert.strictEqual(data.success, true);
                assert.ok(data.reply.length > 80);
            }

            // Empty message returns 400
            const empty = await request(server, "/api/ai-chat", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Cookie": cookie, "X-CSRF-Token": csrf },
                body: JSON.stringify({ message: "   " })
            });
            assert.strictEqual(empty.status, 400);

            // Itinerary builder works with valid CSRF
            const itRes = await request(server, "/api/ai-itinerary", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Cookie": cookie, "X-CSRF-Token": csrf },
                body: JSON.stringify({ destination: "Buddhist Circuit", tradition: "Buddhism", days: 5, travelers: 2 })
            });
            assert.strictEqual(itRes.status, 200);
            assert.strictEqual(JSON.parse(itRes.body).success, true);
        });

        await test("Protected JSON save API returns 401 when signed out", async () => {
            const page = await request(server, "/listings");
            const { cookie, csrf } = extractCookieAndCsrf(page);
            const res = await request(server, "/api/user/toggle-save", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json", "Cookie": cookie, "X-CSRF-Token": csrf },
                body: JSON.stringify({ slug: "kedarnath", kind: "save" })
            });
            assert.strictEqual(res.status, 401);
        });

        await test("Data integrity: /api/stats, category filter, limit=all, recovered images & disambiguated shrines", async () => {
            const statsRes = await request(server, "/api/stats");
            assert.strictEqual(statsRes.status, 200);
            const stats = JSON.parse(statsRes.body);
            assert.strictEqual(stats.success, true);
            assert.ok(stats.totalUnique >= 240, `Expected >= 240 unique places, got ${stats.totalUnique}`);
            assert.ok(stats.byState.length >= 25);
            assert.ok(stats.byCategory.length >= 10);

            const allRes = await request(server, "/api/listings?limit=all");
            assert.strictEqual(allRes.status, 200);
            const allJson = JSON.parse(allRes.body);
            assert.strictEqual(allJson.items.length, stats.totalUnique);
            assert.strictEqual(stats.totalUnique, 693, `Expected exactly 693 unique places, got ${stats.totalUnique}`);

            // Exhaustive pagination walk: verify zero skipped or duplicate records across all pages
            const seenSlugs = new Set();
            let p = 1, tp = 1;
            do {
                const pgRes = await request(server, `/api/listings?limit=24&sort=name-asc&page=${p}`);
                assert.strictEqual(pgRes.status, 200);
                const pg = JSON.parse(pgRes.body);
                tp = pg.totalPages;
                pg.items.forEach(item => seenSlugs.add(item.slug));
                p++;
            } while (p <= tp);
            assert.strictEqual(seenSlugs.size, stats.totalUnique, `Pagination walk returned ${seenSlugs.size} unique slugs instead of ${stats.totalUnique}`);

            // Recently added sort works
            const recRes = await request(server, "/listings?sort=recent");
            assert.strictEqual(recRes.status, 200);

            const catRes = await request(server, "/listings?category=Sikh+Takht");
            assert.strictEqual(catRes.status, 200);
            assert.ok(catRes.body.includes("Hazur Sahib"));

            const viewAllRes = await request(server, "/listings?limit=all");
            assert.strictEqual(viewAllRes.status, 200);
            assert.ok(viewAllRes.body.includes(`1–${stats.totalUnique}`));

            // Verify disambiguated shrines, recovered sibling places, AND newly expanded multi-faith icons
            for (const slug of [
                "st-josephs-cathedral",
                "st-josephs-cathedral-madhya-pradesh",
                "gurudwara-singh-sabha",
                "gurudwara-singh-sabha-madhya-pradesh",
                "hazrat-tawakkal-mastan-dargah",
                "sher-khan-dargah",
                "gurudwara-assam",
                "cheraman-juma-masjid-kodungallur",
                "gurdwara-bangla-sahib",
                "se-cathedral",
                "our-lady-of-the-immaculate-conception-church",
                "jamia-masjid-srinagar",
                "tawang-monastery",
                "sammed-shikharji-parasnath-hill",
                "ohel-david-synagogue-pune",
                "shirdi-sai-baba-sansthan"
            ]) {
                const r = await request(server, `/listings/${slug}`);
                assert.strictEqual(r.status, 200, `Expected 200 for ${slug}, got ${r.status}`);
            }

            // Recovered authentic photo loads
            const imgRes = await request(server, "/photo/legacy/gir-temples.png");
            assert.strictEqual(imgRes.status, 200);
        });

        await test("Location-aware API: /api/nearby, sort=nearest, and AI userLocation near-me", async () => {
            // Invalid coords -> 400
            const bad = await request(server, "/api/nearby?lat=abc&lng=72.8");
            assert.strictEqual(bad.status, 400);

            // Mumbai proximity -> should return Maharashtra sites within short distance, sorted ascending
            const mumbaiRes = await request(server, "/api/nearby?lat=19.076&lng=72.8777&limit=6");
            assert.strictEqual(mumbaiRes.status, 200);
            const mumbai = JSON.parse(mumbaiRes.body);
            assert.strictEqual(mumbai.success, true);
            assert.strictEqual(mumbai.items.length, 6);
            assert.ok(mumbai.items[0].state === "Maharashtra", `Closest to Mumbai should be in Maharashtra, got ${mumbai.items[0].state}`);
            for (let i = 1; i < mumbai.items.length; i++) {
                assert.ok(mumbai.items[i].distanceFromUserKm >= mumbai.items[i - 1].distanceFromUserKm, "Nearby items must be sorted ascending");
            }

            // Kochi Christian filter -> should return Kerala churches near Kochi
            const kochiRes = await request(server, "/api/nearby?lat=9.9312&lng=76.2673&religion=christianity&limit=4");
            assert.strictEqual(kochiRes.status, 200);
            const kochi = JSON.parse(kochiRes.body);
            assert.ok(kochi.items.every(x => x.religion === "Christianity" && x.state === "Kerala"));

            // Explorer sort=nearest returns distanceFromUserKm
            const sortRes = await request(server, "/api/listings?sort=nearest&lat=19.076&lng=72.8777&limit=5");
            assert.strictEqual(sortRes.status, 200);
            const sortJson = JSON.parse(sortRes.body);
            assert.ok(typeof sortJson.items[0].roadEstimateKm === "number" && sortJson.items[0].roadEstimateKm < 60);

            // AI near-me query adapts dynamically to Kochi
            const aiPage = await request(server, "/ai-guide");
            const { cookie, csrf } = extractCookieAndCsrf(aiPage);
            const aiNear = await request(server, "/api/ai-chat", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Cookie": cookie, "X-CSRF-Token": csrf },
                body: JSON.stringify({
                    message: "Which sacred places are near me?",
                    userLocation: { city: "Kochi", state: "Kerala", lat: 9.9312, lng: 76.2673 }
                })
            });
            assert.strictEqual(aiNear.status, 200);
            const aiData = JSON.parse(aiNear.body);
            assert.ok(aiData.reply.includes("Kochi"), "AI reply should reference user's chosen city Kochi");
            assert.ok(aiData.reply.includes("Kerala"), "AI reply should return Kerala destinations near Kochi");

            // Location picker modal and Nearest sort present in HTML
            const home = await request(server, "/");
            assert.ok(home.body.includes("ipLocationModal"));
            assert.ok(home.body.includes("nearYouSection"));
            assert.ok(home.body.includes("ip-grid-featured-10"), "Featured grid should include all 10 religions equally");
            assert.ok(home.body.includes("One City, Many Faiths"));
            const unity = await request(server, "/unity");
            assert.strictEqual(unity.status, 200);
            assert.ok(unity.body.includes("Mumbai") && unity.body.includes("Kolkata"));
            const relIslam = await request(server, "/religions/islam");
            assert.ok(relIslam.body.includes("Assalamu Alaikum"));
            const budget = await request(server, "/budget");
            assert.ok(budget.body.includes('id="originCity" value=""'), "Budget hidden origin should start empty (no New Delhi lock-in)");
            assert.ok(budget.body.includes("originCitySelect"));
            const listings = await request(server, "/listings");
            assert.ok(listings.body.includes("Nearest to Me"));
            assert.ok(listings.body.includes("ip-dist-badge"));
        });

        await test("404 handler returns branded 404 page and JSON 404 for API", async () => {
            const p404 = await request(server, "/this-page-does-not-exist");
            assert.strictEqual(p404.status, 404);
            assert.ok(p404.body.includes("Sacred Path Not Found"));

            const api404 = await request(server, "/api/nonexistent");
            assert.strictEqual(api404.status, 404);
        });
    } finally {
        server.close();
    }

    const failed = results.filter(r => !r.ok);
    console.log(`\nSummary: ${results.length - failed.length}/${results.length} test suites passed.`);
    if (failed.length > 0) {
        process.exit(1);
    }
    process.exit(0);
}

runTests().catch(err => {
    console.error("Test runner fatal error:", err);
    process.exit(1);
});
