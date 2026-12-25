// routes/circuit.js
// Pilgrimage Circuits & Multi-Stop Journey Planning

const express = require("express");
const router = express.Router();
const { CIRCUITS, getCircuitBySlug, getAllListings, RELIGIONS } = require("../services/dataStore");
const { cleanText } = require("../middleware/security");

// GET /circuits - All curated pilgrimage circuits
router.get("/circuits", (req, res) => {
    const filterReligion = cleanText(req.query.religion || "", 40).toLowerCase();
    const circuits = filterReligion && filterReligion !== "all"
        ? CIRCUITS.filter(c => c.religionSlug === filterReligion || c.religion.toLowerCase() === filterReligion)
        : CIRCUITS;

    res.render("circuits/index.ejs", {
        pageTitle: "Sacred Pilgrimage Circuits of India | India Pilgrimage",
        pageDescription: "Multi-stop pilgrimage journeys including Char Dham, Buddhist Circuit, Sikh Five Takhts, Sufi Heritage, Jain Tirthas, Christian Heritage, and Parsi/Jewish/Bahá'í Harmony Trail.",
        circuits,
        religions: RELIGIONS,
        activeReligion: filterReligion || "all"
    });
});

// GET /circuits/:slug - Detailed circuit page with route map & multi-stop planner
router.get("/circuits/:slug", async (req, res, next) => {
    try {
        const circuit = getCircuitBySlug(req.params.slug);
        if (!circuit) {
            return res.status(404).render("errors/404.ejs", {
                pageTitle: "Circuit Not Found | India Pilgrimage",
                message: "That pilgrimage circuit was not found. Browse our seven curated multi-faith journeys."
            });
        }

        const all = await getAllListings();
        const enrichedStops = circuit.stops.map(stop => {
            const match = all.find(l => l.title.toLowerCase() === stop.title.toLowerCase()) ||
                          all.find(l => l.title.toLowerCase().includes(stop.title.toLowerCase().split("(")[0].trim()));
            return {
                ...stop,
                slug: match ? match.slug : null,
                image: match ? match.image : circuit.image,
                visitingTime: match ? match.visitingTime : "Verify official local timings",
                railwayStation: match ? match.railwayStation : `Regional railhead in ${stop.state}`
            };
        });

        const otherCircuits = CIRCUITS.filter(c => c.slug !== circuit.slug).slice(0, 3);

        res.render("circuits/show.ejs", {
            pageTitle: `${circuit.title} — Route & Planner | India Pilgrimage`,
            pageDescription: circuit.summary,
            ogImage: circuit.image,
            circuit,
            stops: enrichedStops,
            otherCircuits
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
