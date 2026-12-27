// services/aiService.js
// Inclusive Multi-Religion Divya Yatra AI Service
// Supports Google Gemini (server-side key), OpenAI (server-side key), and a balanced offline Knowledge Engine.

const { CATALOG } = require("../data/catalog");
const { RELIGIONS, getReligionByName } = require("../data/religions");
const { CIRCUITS } = require("../data/circuits");
const { haversineKm } = require("../data/cities");
const ROAD_FACTOR = 1.28;

const SYSTEM_PROMPT = `
You are 'Divya Yatra AI', an inclusive, respectful, well-informed spiritual heritage and travel planning assistant for INDIA PILGRIMAGE ("One Nation. Many Faiths. Countless Sacred Journeys.").

Equal Representation Principle:
- Represent ALL religious and spiritual traditions of India equally and respectfully: Hinduism, Islam (including Sufi heritage), Sikhism, Christianity, Buddhism, Jainism, and Other Traditions (Parsi/Zoroastrian, Jewish, and Bahá'í heritage).
- Never assume the user belongs to any single religion. Adapt tone, terminology, and etiquette guidance gracefully to the tradition(s) asked about.

Accuracy & Honesty Rules:
- NEVER fabricate live darshan/prayer timings, ticket prices, weather forecasts, seat availability, crowd levels, or unverified historical dates.
- Clearly advise travellers to verify official shrine board / parish / mosque / gurdwara / synagogue / trust portals for current schedules, permits, and entry rules (e.g., Uttarakhand Char Dham registration, TTD portal, Sabbath closures, Lotus Temple Monday closure, Zoroastrian inner-sanctum entry rules).
- When sharing historical or spiritual background, stick to widely accepted facts and note where accounts are based on living tradition.

Guidance Focus:
1. Balanced day-by-day itineraries suited to pace, seniors/accessibility, and families.
2. Respectful etiquette, dress code, head covering, footwear, photography, and entry guidelines.
3. Practical transit (nearest railway junction, airport, road access) and budget-friendly options (dharamshalas, sarais, ashrams, langar, annadanam, community hospitality).
4. Multi-stop pilgrimage circuits (Char Dham, Buddhist Circuit, Sikh Five Takhts, Sufi Heritage, Jain Marble Tirthas, Christian Heritage Trail, Parsi/Jewish/Bahá'í Harmony Trail).

Formatting:
- Warm, clear, concise markdown with headings and bullet points.
- Use approximate INR ranges only as indicative planning estimates, clearly labelled as approximate.
`;

async function fetchWithTimeout(url, options, timeoutMs = 15000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(timer);
    }
}

async function callGemini(apiKey, prompt, history = []) {
    const contents = [];

    if (Array.isArray(history) && history.length > 0) {
        history.slice(-8).forEach(item => {
            if (!item || typeof item !== "object") return;
            const role = item.role === "assistant" || item.role === "model" ? "model" : "user";
            const text = String(item.content || item.text || "").slice(0, 1200);
            if (text) {
                contents.push({ role, parts: [{ text }] });
            }
        });
    }

    contents.push({
        role: "user",
        parts: [{ text: prompt }]
    });

    const preferredModel = process.env.GEMINI_MODEL && process.env.GEMINI_MODEL.trim();
    const models = preferredModel
        ? [preferredModel, "gemini-3.6-flash", "gemini-3.5-flash"]
        : ["gemini-3.6-flash", "gemini-3.5-flash"];

    let lastError = null;
    for (const model of models) {
        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
            const res = await fetchWithTimeout(
                url,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "x-goog-api-key": apiKey
                    },
                    body: JSON.stringify({
                        systemInstruction: {
                            parts: [{ text: SYSTEM_PROMPT }]
                        },
                        contents,
                        generationConfig: {
                            temperature: 0.55,
                            maxOutputTokens: 1200
                        }
                    })
                },
                18000
            );

            if (!res.ok) {
                const errText = await res.text();
                throw new Error(`Gemini ${model} HTTP ${res.status}: ${errText.slice(0, 200)}`);
            }

            const data = await res.json();
            const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (reply && reply.trim()) {
                return { text: reply.trim(), provider: "gemini", model };
            }
        } catch (err) {
            lastError = err;
            console.warn(`Gemini (${model}) error:`, err.message);
        }
    }

    throw lastError || new Error("Gemini returned an empty response");
}

async function callOpenAI(apiKey, prompt, history = []) {
    const messages = [{ role: "system", content: SYSTEM_PROMPT }];

    if (Array.isArray(history) && history.length > 0) {
        history.slice(-8).forEach(item => {
            if (!item || typeof item !== "object") return;
            const role = item.role === "assistant" || item.role === "model" ? "assistant" : "user";
            const content = String(item.content || item.text || "").slice(0, 1200);
            if (content) messages.push({ role, content });
        });
    }

    messages.push({ role: "user", content: prompt });

    const model = (process.env.OPENAI_MODEL && process.env.OPENAI_MODEL.trim()) || "gpt-4o-mini";
    const res = await fetchWithTimeout(
        "https://api.openai.com/v1/chat/completions",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model,
                messages,
                temperature: 0.55,
                max_tokens: 1200
            })
        },
        18000
    );

    if (!res.ok) {
        const errText = await res.text();
        throw new Error(`OpenAI HTTP ${res.status}: ${errText.slice(0, 200)}`);
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (reply && reply.trim()) {
        return { text: reply.trim(), provider: "openai", model };
    }
    throw new Error("OpenAI returned an empty response");
}

function formatSiteResponse(site, userLocation = null) {
    const rel = getReligionByName(site.religion);
    let distLine = "";
    if (userLocation && site.coordinates && typeof site.coordinates.lat === "number") {
        const km = Math.max(1, Math.round(haversineKm(userLocation.lat, userLocation.lng, site.coordinates.lat, site.coordinates.lng) * ROAD_FACTOR));
        distLine = `\n- **Approx. Distance from ${userLocation.city}:** ~${km.toLocaleString("en-IN")} km by road *(indicative estimate)*`;
    }
    return `### ${rel.icon} ${site.title} (${site.religion})

- **Location:** ${site.city ? site.city + ", " : ""}${site.state}, India${distLine}
- **Overview:** ${site.description}
- **Historical Context:** ${site.history}
- **Significance:** ${site.significance}
- **Visiting Hours:** ${site.visitingTime} *(please verify official local timings before travel)*
- **Best Time to Visit:** ${site.bestTimeToVisit}
- **Connectivity:**
  - **Rail:** ${site.railwayStation || "Check nearby railway junction"}
  - **Air:** ${site.airport || "Check nearest regional airport"}
  - **Bus:** ${site.busStand || "Local bus access available"}
- **Nearby Heritage:** ${site.nearbyAttractions || "Explore surrounding cultural and historic sites."}
- **Visitor Etiquette & Guidance:** ${site.visitorGuidance}

**Helpful Links:** [View Full Details](/listings/${site.slug}) · [Explore ${site.religion}](/religions/${rel.slug}) · [Plan Budget](/budget?place=${encodeURIComponent(site.slug)}) · [Open on Map](/maps?religion=${encodeURIComponent(rel.slug)})`;
}

function formatCircuitResponse(circuit) {
    const stopLines = circuit.stops
        .map((s, idx) => `${idx + 1}. **${s.day} — ${s.title}** (${s.state}): ${s.note}`)
        .join("\n");
    const highlightLines = circuit.highlights.map(h => `- ${h}`).join("\n");

    return `### ${circuit.icon} ${circuit.title}

- **Tradition:** ${circuit.religion}
- **Suggested Duration:** ${circuit.durationDays} days *(approx. ${circuit.distanceKm} km route)*
- **Starting Hub:** ${circuit.startingHub}
- **Best Season:** ${circuit.bestSeason} · **Pace:** ${circuit.difficulty}

#### Stop-by-Stop Plan
${stopLines}

#### Key Planning Notes
${highlightLines}

*Note: Please confirm official registrations, seasonal openings, and transit schedules directly with local authorities before departure.*

**Helpful Links:** [Open Circuit Page](/circuits/${circuit.slug}) · [Estimate Budget](/budget?circuit=${encodeURIComponent(circuit.slug)}) · [Interactive Map](/maps?circuit=${encodeURIComponent(circuit.slug)})`;
}

// Balanced, truthful built-in knowledge engine covering ALL 10 named traditions equally
function getBuiltInResponse(query, userLocation = null) {
    const q = String(query || "").toLowerCase().trim();

    // 0. Location-aware "near me" / "closest" / "nearby" recommendations using user's chosen city or GPS
    if (userLocation && /(near\s*me|nearby|closest|around\s*me|near\s+my\s+(city|location)|from\s+here|local\s+shrines|local\s+temples)/.test(q)) {
        const relFilter =
            /dargah|sufi|mosque|masjid|islam|muslim/.test(q) ? "Islam" :
            /sikh|gurdwara|gurudwara|takht/.test(q) ? "Sikhism" :
            /christian|church|basilica|cathedral/.test(q) ? "Christianity" :
            /buddh|stupa|monastery|gompa/.test(q) ? "Buddhism" :
            /jain|tirth/.test(q) ? "Jainism" :
            /parsi|zoroastrian|fire temple|agiary/.test(q) ? "Zoroastrianism (Parsi)" :
            /jewish|judaism|synagogue/.test(q) ? "Judaism" :
            /bahá|bahai|lotus/.test(q) ? "Bahá'í Faith" :
            /interfaith|universal|ashram/.test(q) ? "Interfaith & Universal" :
            /hindu|temple|jyotirlinga|dham/.test(q) ? "Hinduism" : null;

        const pool = CATALOG
            .filter(s => s.coordinates && typeof s.coordinates.lat === "number" && (!relFilter || s.religion === relFilter))
            .map(s => ({
                site: s,
                km: Math.max(1, Math.round(haversineKm(userLocation.lat, userLocation.lng, s.coordinates.lat, s.coordinates.lng) * ROAD_FACTOR))
            }))
            .sort((a, b) => a.km - b.km)
            .slice(0, 8);

        if (pool.length > 0) {
            const lines = pool.map(x => `- ${x.site.faithIcon} **[${x.site.title}](/listings/${x.site.slug})** — ~${x.km.toLocaleString("en-IN")} km from ${userLocation.city} (${x.site.religion} · ${x.site.state})`);
            return `### 📍 Closest ${relFilter ? relFilter + " " : ""}Sacred Destinations to ${userLocation.city}

Based on your selected location (**${userLocation.city}${userLocation.state ? ", " + userLocation.state : ""}**), here are the nearest verified destinations across our catalog:

${lines.join("\n")}

*Note: Distances are approximate highway estimates from your selected city/GPS position. Verify live routes on maps before departure.*

**Explore Further:** [View on Interactive Map](/maps) · [Browse Nearest First](/listings?sort=nearest&lat=${userLocation.lat}&lng=${userLocation.lng}) · [Estimate Budget](/budget)`;
        }
    }

    // 1. Check direct circuit matches first
    const matchedCircuit = CIRCUITS.find(c =>
        q.includes(c.slug.replace(/-/g, " ")) ||
        q.includes(c.title.toLowerCase()) ||
        (c.slug === "char-dham-yatra" && /char\s*dham|yamunotri|gangotri/.test(q)) ||
        (c.slug === "buddhist-circuit" && /buddhist\s*circuit|buddha\s*trail/.test(q)) ||
        (c.slug === "sikh-takht-circuit" && /five\s*takht|panj\s*takht|takht\s*circuit/.test(q)) ||
        (c.slug === "sufi-heritage-circuit" && /sufi\s*circuit|sufi\s*heritage|islamic\s*circuit/.test(q)) ||
        (c.slug === "jain-tirtha-circuit" && /jain\s*circuit|tirtha\s*circuit/.test(q)) ||
        (c.slug === "christian-heritage-circuit" && /christian\s*circuit|church\s*trail|basilica\s*trail/.test(q)) ||
        (c.slug === "sacred-harmony-circuit" && /harmony\s*circuit|parsi.*jew|interfaith\s*circuit/.test(q))
    );
    if (matchedCircuit) return formatCircuitResponse(matchedCircuit);

    // 2. Check direct destination matches in the enriched catalog (now 260 places!)
    let bestSite = null;
    let bestScore = 0;
    for (const site of CATALOG) {
        const titleLower = site.title.toLowerCase();
        const baseName = titleLower.split("(")[0].trim();
        let score = 0;
        if (q.includes(titleLower)) score = 12;
        else if (baseName.length >= 4 && q.includes(baseName)) score = 9;
        else {
            const keywords = baseName.split(/[\s,]+/).filter(w => w.length >= 5 && !["temple", "temples", "church", "shrine", "stupa", "dargah", "masjid", "mosque", "sahib", "mount", "great", "sacred", "synagogue", "basilica", "cathedral", "monastery", "gurdwara", "gurudwara", "jyotirlinga"].includes(w));
            for (const kw of keywords) {
                if (q.includes(kw)) score += 3;
            }
        }
        if (site.featured && score > 0) score += 1;
        if (score > bestScore) {
            bestScore = score;
            bestSite = site;
        }
    }
    if (bestSite && bestScore >= 4) {
        return formatSiteResponse(bestSite, userLocation);
    }

    // 2b. Natural-language state/city + religion/category catalog lookup (e.g. "churches in Kerala", "dargahs in Delhi", "monasteries in Ladakh")
    const statesList = [...new Set(CATALOG.map(s => s.state).filter(s => s && s !== "India"))];
    const matchedState = statesList.find(st => q.includes(st.toLowerCase()));
    const categoryWord =
        /dargah|sufi/.test(q) ? "Dargah" :
        /mosque|masjid/.test(q) ? "Mosque" :
        /gurdwara|gurudwara|takht/.test(q) ? "Sikh" :
        /church|basilica|cathedral/.test(q) ? "Christianity" :
        /monastery|gompa|stupa|buddh/.test(q) ? "Buddhism" :
        /synagogue|jewish/.test(q) ? "Synagogue" :
        /parsi|zoroastrian|atash|fire temple/.test(q) ? "Fire Temple" :
        /jain|tirth/.test(q) ? "Jainism" :
        /jyotirlinga/.test(q) ? "Jyotirlinga" :
        /temple|dham|hindu/.test(q) ? "Hinduism" : null;

    if (matchedState || categoryWord === "Synagogue" || categoryWord === "Fire Temple" || categoryWord === "Jyotirlinga") {
        let matches = CATALOG.filter(s => {
            const stOk = !matchedState || (s.state || "").toLowerCase() === matchedState.toLowerCase();
            if (!stOk) return false;
            if (!categoryWord) return true;
            if (categoryWord === "Dargah") return (s.category || "").includes("Dargah");
            if (categoryWord === "Mosque") return (s.category || "").includes("Mosque");
            if (categoryWord === "Sikh") return s.religion === "Sikhism";
            if (categoryWord === "Christianity") return s.religion === "Christianity";
            if (categoryWord === "Buddhism") return s.religion === "Buddhism";
            if (categoryWord === "Jainism") return s.religion === "Jainism";
            if (categoryWord === "Hinduism") return s.religion === "Hinduism";
            if (categoryWord === "Synagogue") return (s.category || "").includes("Synagogue");
            if (categoryWord === "Fire Temple") return (s.category || "").includes("Fire Temple");
            if (categoryWord === "Jyotirlinga") return (s.category || "").includes("Jyotirlinga");
            return true;
        });
        if (matches.length > 0) {
            const heading = matchedState
                ? `${categoryWord ? categoryWord + " " : ""}Sacred Destinations in ${matchedState}`
                : `${categoryWord} Heritage Destinations in India`;
            const lines = matches.slice(0, 12).map(m => `- ${m.faithIcon} **[${m.title}](/listings/${m.slug})** (${m.religion} · ${m.city && m.city !== m.state ? m.city + ", " : ""}${m.state}): ${m.description}`);
            const moreLink = matchedState
                ? `/listings?state=${encodeURIComponent(matchedState)}`
                : `/listings?category=${encodeURIComponent(categoryWord === "Synagogue" ? "Synagogue" : categoryWord === "Fire Temple" ? "Fire Temple / Parsi Heritage" : "Jyotirlinga / Dham")}`;
            return `### 🕊️ ${heading} (${matches.length} found)

${lines.join("\n")}

${matches.length > 12 ? `\n*...and ${matches.length - 12} more sacred sites in our catalog.*\n` : ""}
**Explore Further:** [View All on Explorer](${moreLink}) · [Open Interactive Map](/maps)`;
        }
    }

    // 3. Tradition-level queries (all 7 equally supported!)
    const matchedReligion = RELIGIONS.find(r =>
        q.includes(r.slug) ||
        q.includes(r.name.toLowerCase()) ||
        (r.slug === "islam" && /(muslim|sufi|mosque|dargah|qawwali|eid|urs|islamic)/.test(q)) ||
        (r.slug === "sikhism" && /(sikh|gurdwara|gurudwara|langar|khalsa|gurpurab)/.test(q)) ||
        (r.slug === "christianity" && /(christian|church|basilica|cathedral|christmas|easter|mass)/.test(q)) ||
        (r.slug === "buddhism" && /(buddh|stupa|monastery|vesak|dhamma|meditation)/.test(q)) ||
        (r.slug === "jainism" && /(jain|tirthankar|ahimsa|paryushana|mahavir)/.test(q)) ||
        (r.slug === "hinduism" && /(hindu|jyotirlinga|diwali|kumbh|shakti|temple|aarti)/.test(q)) ||
        (r.slug === "zoroastrianism" && /(parsi|zoroastrian|fire temple|atash|sanjan|navroz)/.test(q)) ||
        (r.slug === "judaism" && /(jewish|judaism|synagogue|hanukkah|passover|sabbath)/.test(q)) ||
        (r.slug === "bahai" && /(bahá|bahai|lotus temple|ridvan|naw-ruz)/.test(q)) ||
        (r.slug === "interfaith" && /(interfaith|universal|matrimandir|auroville|aurobindo|kabir|sevagram|shirdi)/.test(q))
    );
    if (matchedReligion) {
        const flagship = matchedReligion.flagshipTitles.map(t => `- **${t}**`).join("\n");
        const etiquette = matchedReligion.etiquette.map(e => `- ${e}`).join("\n");
        const festivals = matchedReligion.festivals.map(f => `- **${f.name}** (${f.period}): ${f.note}`).join("\n");
        return `### ${matchedReligion.icon} ${matchedReligion.name} Heritage in India

${matchedReligion.overview}

#### Flagship Destinations
${flagship}

#### Sacred Etiquette & Visitor Respect
${etiquette}

#### Major Observances
${festivals}

#### Travel Guidance
${matchedReligion.travelTips}

**Explore Further:** [${matchedReligion.name} Discovery Page](/religions/${matchedReligion.slug}) · [Filter Explorer](/listings?religion=${encodeURIComponent(matchedReligion.slug)}) · [Interactive Map](/maps?religion=${encodeURIComponent(matchedReligion.slug)})`;
    }

    // 4. Budget / Cost / Low-cost stays
    if (/(budget|cost|cheap|save|dharamshala|sarai|ashram|stay|expense)/.test(q)) {
        return `### 💰 Inclusive Budget Planning Guide

Pilgrimages across India can be planned thoughtfully across every budget tier:

- **Community Hospitality & Low-Cost Stays (approx. ₹200–₹900/night):** Official shrine-board guesthouses (TTD, GMVN, Kashi Trust), Gurdwara Sarais, monastery guesthouses, and registered dharamshalas or church retreat centres.
- **Food & Community Meals (₹0–₹300/day):** Sikh Gurdwaras offer free **Langar** to everyone; several temples and dargahs offer **Annadanam / Tabarruk**; Jain **bhojanshalas** serve pure vegetarian meals at modest rates.
- **Transport:** Book IRCTC trains (Sleeper / 3AC) well ahead; state transport buses connect most major railheads directly to sacred towns.
- **Always add a 10–15% contingency buffer** for local autos, luggage lockers, ropeways, and donations.

Use our interactive [Smart Budget Planner](/budget) to calculate an itemized INR estimate for your exact destination, travellers, duration, and comfort level.`;
    }

    // 5. General Itinerary / Multi-day planning
    if (/(itinerary|plan|days|day|trip|route|schedule)/.test(q)) {
        return `### 🗓️ Planning a Respectful Multi-Faith Sacred Journey

Here is a balanced daily rhythm that works well across temples, mosques, dargahs, gurdwaras, churches, monasteries, Jain tirthas, and heritage synagogues:

- **Early Morning:** Visit during calm dawn hours (for morning prayers, *Amrit Vela* kirtan, *Mangala Aarti*, or quiet meditation). Wear modest attire and check day-of-week closures (e.g., Lotus Temple closed Mondays; Paradesi Synagogue closed Fri–Sat).
- **Mid-Morning:** Explore adjacent heritage quarters, museums, and historical landmarks before midday heat.
- **Afternoon:** Rest during mid-day closure windows common at many shrines; enjoy local vegetarian/regional cuisine or community Langar/Annadanam.
- **Evening:** Attend evening reflection, lamp rituals, Qawwali sessions, choral Vespers, or sunset strolls around courtyards and ghats.

Use the **Itinerary Builder** tab on this page — or explore our 7 curated [Pilgrimage Circuits](/circuits) — for a tailored stop-by-stop guide!`;
    }

    // 6. Etiquette & Respect
    if (/(etiquette|dress|rule|shoe|photo|respect|custom)/.test(q)) {
        return `### 🕊️ Universal Sacred Etiquette Across India's Faiths

- **Modest Clothing:** Cover shoulders and knees across all places of worship.
- **Head Coverings:** Essential in Sikh Gurdwaras (free scarves provided) and inside Islamic mosques/dargahs.
- **Footwear:** Remove shoes before entering sanctums, prayer halls, courtyards, and stupas (socks help on hot stone in summer).
- **Leather & Devices:** Jain temples strictly prohibit leather items, phones, and cameras inside. Many Hindu temples and historic synagogues also restrict interior photography.
- **Respect Entry Policies:** Active Zoroastrian fire-temple sanctums are traditionally restricted to practicing Zoroastrians; visitors are warmly welcomed in heritage towns such as Udvada and community museums.

Read the complete [Universal Sacred Etiquette Guide](/etiquette) for detailed guidance by tradition.`;
    }

    // Default welcoming multi-faith response
    return `### 🕊️ Welcome to Divya Yatra AI
*One Nation. Many Faiths. Countless Sacred Journeys.*

I can help you plan respectful, practical journeys across **all seven traditions** in our catalog:

- **Hinduism:** Kedarnath, Badrinath, Varanasi, Tirupati, Ayodhya, Rameswaram, Dwarka, Puri
- **Islam & Sufism:** Ajmer Sharif, Haji Ali Dargah, Jama Masjid, Hazrat Nizamuddin Dargah
- **Sikhism:** Golden Temple, Anandpur Sahib, Patna Sahib, Hazur Sahib, Hemkund Sahib
- **Christianity:** Basilica of Bom Jesus, Velankanni Basilica, St. Thomas Mount, San Thome Basilica
- **Buddhism:** Bodh Gaya, Sarnath, Kushinagar, Sanchi, Nalanda
- **Jainism:** Palitana, Ranakpur, Dilwara Temples, Shravanabelagola
- **Zoroastrianism (Parsi):** Iranshah Atash Behram Udvada, Navsari Atash Behram, Dadyseth, Wadia & Anjuman Atash Behrams, Sanjan Stambh
- **Judaism:** Paradesi Synagogue Kochi, Magen David Kolkata, Keneseth Eliyahoo Mumbai, Ohel David Pune, Chendamangalam & Paravur Synagogues
- **Bahá'í Faith:** Lotus Temple New Delhi, Panchgani Bahá'í Centre, Barli Institute Indore, Jaipur Bahá'í Centre
- **Interfaith & Universal:** Shirdi Sai Baba Sansthan, Matrimandir Auroville, Sri Aurobindo Ashram, Kabir Chaura Math, Sevagram Ashram

Try asking about **any destination, religion, etiquette rule, budget strategy, or pilgrimage circuit** — or use the **Itinerary Builder** to create a structured multi-day plan!`;
}

async function getAIResponse(message, history = [], userLocation = null) {
    const cleanMsg = String(message || "").trim().slice(0, 2000);
    const locPrefix = userLocation
        ? `[Traveller's preferred starting location: ${userLocation.city}${userLocation.state ? ", " + userLocation.state : ""} (lat ${userLocation.lat.toFixed(3)}, lng ${userLocation.lng.toFixed(3)}). Tailor distance/transit/origin suggestions to this city rather than assuming New Delhi.]\n\n`
        : "";
    const providerPrompt = locPrefix + cleanMsg;
    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (geminiKey && geminiKey.trim() !== "" && !geminiKey.includes("<") && !geminiKey.includes("your_")) {
        try {
            return await callGemini(geminiKey.trim(), providerPrompt, history);
        } catch (err) {
            console.warn("Gemini unavailable, trying next provider:", err.message);
        }
    }

    if (openaiKey && openaiKey.trim() !== "" && !openaiKey.includes("<") && !openaiKey.includes("your_")) {
        try {
            return await callOpenAI(openaiKey.trim(), providerPrompt, history);
        } catch (err) {
            console.warn("OpenAI unavailable, falling back to built-in knowledge engine:", err.message);
        }
    }

    return {
        text: getBuiltInResponse(cleanMsg, userLocation),
        provider: "built-in",
        model: "multi-faith-knowledge-engine"
    };
}

function getAIStatus() {
    const hasGemini = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() && !process.env.GEMINI_API_KEY.includes("<") && !process.env.GEMINI_API_KEY.includes("your_"));
    const hasOpenAI = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim() && !process.env.OPENAI_API_KEY.includes("<") && !process.env.OPENAI_API_KEY.includes("your_"));
    return {
        hasGemini,
        hasOpenAI,
        mode: hasGemini ? "Gemini Live AI" : (hasOpenAI ? "OpenAI Live AI" : "Built-in Multi-Faith Engine")
    };
}

module.exports = {
    getAIResponse,
    getBuiltInResponse,
    getAIStatus
};
