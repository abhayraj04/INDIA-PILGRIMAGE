// services/dataStore.js
// Unified data access layer combining MongoDB Atlas/local persistence with resilient catalog fallback.

const mongoose = require("mongoose");
const Listing = require("../models/listing");
const { CATALOG, enrichItem, detectReligion, getReligionCounts, getUniqueStates, getUniqueCities, slugify } = require("../data/catalog");
const { RELIGIONS, getReligionBySlug, getReligionByName } = require("../data/religions");
const { CIRCUITS, getCircuitBySlug } = require("../data/circuits");

function isDbConnected() {
    return mongoose.connection.readyState === 1;
}

function normalizeDoc(doc, idx = 0) {
    const raw = doc && typeof doc.toObject === "function" ? doc.toObject() : { ...doc };
    // Preserve MongoDB ObjectId string if present
    const mongoId = raw._id ? String(raw._id) : null;
    const enriched = enrichItem(raw, idx);
    if (mongoId) enriched._id = mongoId;
    return enriched;
}

async function getAllListings() {
    if (isDbConnected()) {
        try {
            const docs = await Listing.find({}).lean();
            if (docs && docs.length > 0) {
                return docs.map((d, i) => normalizeDoc(d, i));
            }
        } catch (err) {
            console.warn("DB getAllListings error, using catalog fallback:", err.message);
        }
    }
    return CATALOG;
}

async function getListingByIdOrSlug(idOrSlug) {
    if (!idOrSlug) return null;
    const needle = String(idOrSlug).trim();

    if (isDbConnected()) {
        try {
            if (mongoose.Types.ObjectId.isValid(needle)) {
                const byId = await Listing.findById(needle).lean();
                if (byId) return normalizeDoc(byId);
            }
            const bySlug = await Listing.findOne({ slug: needle.toLowerCase() }).lean();
            if (bySlug) return normalizeDoc(bySlug);
        } catch (err) {
            console.warn("DB getListingByIdOrSlug error, checking catalog:", err.message);
        }
    }

    const lower = needle.toLowerCase();
    return CATALOG.find(item =>
        String(item._id).toLowerCase() === lower ||
        (item.slug && item.slug.toLowerCase() === lower) ||
        slugify(item.title) === lower
    ) || null;
}

async function filterListings(options = {}) {
    const {
        query = "",
        religion = "",
        state = "",
        city = "",
        region = "",
        sort = "featured",
        featuredOnly = false,
        page = 1,
        limit = 24
    } = options;

    let items = await getAllListings();

    if (featuredOnly) {
        items = items.filter(i => i.featured);
    }

    if (religion && religion !== "all") {
        const relObj = getReligionBySlug(religion) || getReligionByName(religion);
        const target = relObj ? relObj.name.toLowerCase() : religion.toLowerCase();
        items = items.filter(i => (i.religion || detectReligion(i)).toLowerCase() === target);
    }

    if (state && state !== "all") {
        const stLower = state.toLowerCase();
        items = items.filter(i => (i.state || "").toLowerCase() === stLower);
    }

    if (city && city !== "all") {
        const ctLower = city.toLowerCase();
        items = items.filter(i => (i.city || "").toLowerCase() === ctLower);
    }

    if (region && region !== "all") {
        const rgLower = region.toLowerCase();
        items = items.filter(i => (i.region || "").toLowerCase() === rgLower);
    }

    if (query && query.trim()) {
        const q = query.trim().toLowerCase();
        items = items.filter(i =>
            (i.title && i.title.toLowerCase().includes(q)) ||
            (i.description && i.description.toLowerCase().includes(q)) ||
            (i.state && i.state.toLowerCase().includes(q)) ||
            (i.city && i.city.toLowerCase().includes(q)) ||
            (i.religion && i.religion.toLowerCase().includes(q)) ||
            (i.subTradition && i.subTradition.toLowerCase().includes(q)) ||
            (i.nearbyAttractions && i.nearbyAttractions.toLowerCase().includes(q))
        );
    }

    switch (sort) {
        case "name-asc":
            items = [...items].sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            items = [...items].sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "state":
            items = [...items].sort((a, b) => (a.state || "").localeCompare(b.state || "") || a.title.localeCompare(b.title));
            break;
        case "distance-asc":
            items = [...items].sort((a, b) => (Number(a.distance) || 9999) - (Number(b.distance) || 9999));
            break;
        case "featured":
        default:
            items = [...items].sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));
            break;
    }

    const total = items.length;
    const safeLimit = Math.max(1, Math.min(200, Number(limit) || 24));
    const totalPages = Math.max(1, Math.ceil(total / safeLimit));
    const safePage = Math.max(1, Math.min(totalPages, Number(page) || 1));
    const start = (safePage - 1) * safeLimit;
    const paged = items.slice(start, start + safeLimit);

    return {
        items: paged,
        allFiltered: items,
        total,
        page: safePage,
        limit: safeLimit,
        totalPages
    };
}

async function getBalancedFeatured(perReligion = 1) {
    const all = await getAllListings();
    const featured = [];
    for (const r of RELIGIONS) {
        const matches = all.filter(i => i.religion === r.name && i.featured);
        const pool = matches.length > 0 ? matches : all.filter(i => i.religion === r.name);
        featured.push(...pool.slice(0, perReligion));
    }
    // Add a couple of extra flagship highlights for balanced 8-card grid
    if (featured.length < 8) {
        const seen = new Set(featured.map(f => f.slug));
        const extra = all.filter(i => i.featured && !seen.has(i.slug));
        featured.push(...extra.slice(0, 8 - featured.length));
    }
    return featured;
}

async function getRelatedListings(listing, limit = 4) {
    if (!listing) return [];
    const all = await getAllListings();
    const sameRelOrState = all.filter(i =>
        i.slug !== listing.slug &&
        (i.religion === listing.religion || i.state === listing.state)
    );
    sameRelOrState.sort((a, b) => {
        const aScore = (a.religion === listing.religion ? 2 : 0) + (a.state === listing.state ? 1 : 0) + (a.featured ? 0.5 : 0);
        const bScore = (b.religion === listing.religion ? 2 : 0) + (b.state === listing.state ? 1 : 0) + (b.featured ? 0.5 : 0);
        return bScore - aScore;
    });
    return sameRelOrState.slice(0, limit);
}

module.exports = {
    isDbConnected,
    getAllListings,
    getListingByIdOrSlug,
    filterListings,
    getBalancedFeatured,
    getRelatedListings,
    getReligionCounts,
    getUniqueStates,
    getUniqueCities,
    RELIGIONS,
    getReligionBySlug,
    getReligionByName,
    CIRCUITS,
    getCircuitBySlug
};
