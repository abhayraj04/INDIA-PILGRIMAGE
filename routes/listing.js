// routes/listing.js
// Destination Explorer with search, religion/state/city/region filters, sorting, pagination, and JSON map API.

const express = require("express");
const router = express.Router();
const {
    filterListings,
    getListingByIdOrSlug,
    getRelatedListings,
    getAllListings,
    getReligionCounts,
    getUniqueStates,
    getUniqueCities,
    RELIGIONS,
    CIRCUITS
} = require("../services/dataStore");
const { cleanText } = require("../middleware/security");

// GET /listings - Destination Explorer
router.get("/listings", async (req, res, next) => {
    try {
        const query = cleanText(req.query.q || req.query.query || "", 120);
        const religion = cleanText(req.query.religion || req.query.faith || "", 60);
        const state = cleanText(req.query.state || "", 60);
        const city = cleanText(req.query.city || "", 60);
        const region = cleanText(req.query.region || "", 40);
        const sort = cleanText(req.query.sort || "featured", 30);
        const page = Math.max(1, Number(req.query.page) || 1);

        const [all, filtered] = await Promise.all([
            getAllListings(),
            filterListings({ query, religion, state, city, region, sort, page, limit: 24 })
        ]);

        const states = getUniqueStates(all);
        const cities = getUniqueCities(all, state);
        const counts = getReligionCounts(all);

        res.render("listings/index.ejs", {
            pageTitle: query
                ? `Search "${query}" — Sacred Destinations | India Pilgrimage`
                : (religion ? `${religion} Pilgrimage Places | India Pilgrimage` : "Explore Sacred Destinations | India Pilgrimage"),
            pageDescription: "Discover India's multi-religion pilgrimage destinations across Hinduism, Islam, Sikhism, Christianity, Buddhism, Jainism, Parsi, Jewish, and Bahá'í heritage.",
            allListings: filtered.items,
            totalCount: filtered.total,
            page: filtered.page,
            totalPages: filtered.totalPages,
            filters: { query, religion, state, city, region, sort },
            states,
            cities,
            religions: RELIGIONS,
            religionCounts: counts,
            regions: ["North", "South", "East", "West", "Central", "Northeast"]
        });
    } catch (err) {
        next(err);
    }
});

// GET /search - Friendly alias into Explorer / Search Results
router.get("/search", async (req, res, next) => {
    try {
        const q = cleanText(req.query.query || req.query.q || "", 120);
        if (!q) return res.redirect("/listings");
        const filtered = await filterListings({ query: q, limit: 60 });
        res.render("listings/search.ejs", {
            pageTitle: `Search "${q}" | India Pilgrimage`,
            pageDescription: `Search results across India's multi-religion sacred destinations for ${q}.`,
            results: filtered.items,
            totalCount: filtered.total,
            query: q,
            religions: RELIGIONS
        });
    } catch (err) {
        next(err);
    }
});

// GET /api/listings - JSON API for autocomplete & interactive maps
router.get("/api/listings", async (req, res, next) => {
    try {
        const query = cleanText(req.query.q || "", 100);
        const religion = cleanText(req.query.religion || "", 60);
        const state = cleanText(req.query.state || "", 60);
        const limit = Math.min(200, Math.max(1, Number(req.query.limit) || 180));

        const filtered = await filterListings({ query, religion, state, limit });
        const payload = filtered.items.map(i => ({
            id: i._id,
            slug: i.slug,
            title: i.title,
            religion: i.religion,
            religionSlug: i.religionSlug,
            icon: i.faithIcon,
            accent: i.accent,
            state: i.state,
            city: i.city,
            description: i.description,
            image: i.image,
            coordinates: i.coordinates,
            visitingTime: i.visitingTime,
            location: i.location,
            featured: i.featured
        }));
        res.json({ success: true, total: filtered.total, items: payload });
    } catch (err) {
        next(err);
    }
});

// GET /listings/:id - Destination Detail Page (accepts Mongo ObjectId OR clean slug)
router.get("/listings/:id", async (req, res, next) => {
    try {
        const listing = await getListingByIdOrSlug(req.params.id);
        if (!listing) {
            return res.status(404).render("errors/404.ejs", {
                pageTitle: "Destination Not Found | India Pilgrimage",
                message: "We could not find that sacred destination. Try exploring by religion or searching our full catalog."
            });
        }

        const related = await getRelatedListings(listing, 4);
        const religionInfo = RELIGIONS.find(r => r.name === listing.religion) || RELIGIONS[0];
        const linkedCircuits = CIRCUITS.filter(c =>
            (listing.circuits || []).includes(c.slug) ||
            c.stops.some(s => s.title.toLowerCase() === listing.title.toLowerCase())
        );

        res.render("listings/show.ejs", {
            pageTitle: `${listing.title} (${listing.religion}) | India Pilgrimage`,
            pageDescription: `${listing.description} Plan your visit with timings, connectivity, etiquette, maps, and AI guidance.`,
            ogImage: listing.image,
            listing,
            religionInfo,
            related,
            linkedCircuits
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
