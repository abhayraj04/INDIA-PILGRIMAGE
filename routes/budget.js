// routes/budget.js
// Smart Multi-Faith Pilgrimage Budget Planner

const express = require("express");
const router = express.Router();
const { getAllListings, CIRCUITS } = require("../services/dataStore");
const { cleanText } = require("../middleware/security");

router.get("/", async (req, res, next) => {
    try {
        const listings = await getAllListings();
        const selectedPlace = cleanText(req.query.place || "", 120);
        const selectedCircuit = cleanText(req.query.circuit || "", 80);

        const sorted = [...listings].sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));

        res.render("budget.ejs", {
            pageTitle: "Smart Pilgrimage Budget Planner | India Pilgrimage",
            pageDescription: "Calculate itemized INR pilgrimage budgets including transport, accommodation, food, local travel, and per-person estimates.",
            listings: sorted,
            circuits: CIRCUITS,
            selectedPlace,
            selectedCircuit
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
