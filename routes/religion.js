// routes/religion.js
// Dedicated discovery pages for all 7 religious & spiritual traditions of India.

const express = require("express");
const router = express.Router();
const {
    RELIGIONS,
    getReligionBySlug,
    getAllListings,
    getReligionCounts,
    CIRCUITS
} = require("../services/dataStore");

// GET /religions - Overview of all 7 traditions
router.get("/religions", async (req, res, next) => {
    try {
        const all = await getAllListings();
        const counts = getReligionCounts(all);
        res.render("religions/index.ejs", {
            pageTitle: "Explore by Religion — Seven Sacred Traditions | India Pilgrimage",
            pageDescription: "Discover India's spiritual diversity across Hinduism, Islam, Sikhism, Christianity, Buddhism, Jainism, Parsi/Zoroastrian, Jewish, and Bahá'í heritage.",
            religions: RELIGIONS,
            religionCounts: counts,
            totalPlaces: all.length
        });
    } catch (err) {
        next(err);
    }
});

// Legacy URL redirect (we now name Zoroastrianism, Judaism, Bahá'í Faith & Interfaith individually!)
router.get("/religions/other-traditions", (req, res) => res.redirect(301, "/religions"));

// GET /religions/:slug - Individual religion discovery page
router.get("/religions/:slug", async (req, res, next) => {
    try {
        const religion = getReligionBySlug(req.params.slug);
        if (!religion) {
            return res.status(404).render("errors/404.ejs", {
                pageTitle: "Tradition Not Found | India Pilgrimage",
                message: "Explore all seven religious and spiritual traditions represented on India Pilgrimage."
            });
        }

        const all = await getAllListings();
        const places = all.filter(p => p.religion === religion.name);

        // Prioritize flagship sites in exact order requested
        const flagshipOrder = new Map(religion.flagshipTitles.map((t, i) => [t.toLowerCase(), i]));
        const sortedPlaces = [...places].sort((a, b) => {
            const aIdx = flagshipOrder.has(a.title.toLowerCase()) ? flagshipOrder.get(a.title.toLowerCase()) : 999;
            const bIdx = flagshipOrder.has(b.title.toLowerCase()) ? flagshipOrder.get(b.title.toLowerCase()) : 999;
            if (aIdx !== bIdx) return aIdx - bIdx;
            if (a.featured !== b.featured) return Number(b.featured) - Number(a.featured);
            return a.title.localeCompare(b.title);
        });

        const relatedCircuits = CIRCUITS.filter(c => c.religionSlug === religion.slug);
        const otherReligions = RELIGIONS.filter(r => r.slug !== religion.slug);

        res.render("religions/show.ejs", {
            pageTitle: `${religion.name} Pilgrimage Destinations in India | India Pilgrimage`,
            pageDescription: religion.tagline,
            ogImage: religion.heroImage,
            religion,
            places: sortedPlaces,
            relatedCircuits,
            otherReligions
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
