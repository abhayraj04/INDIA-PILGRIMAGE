// routes/dashboard.js
// Protected Pilgrim Dashboard: profile, saved destinations, favorites, saved itineraries & budget estimates.

const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/user");
const { requireAuth, cleanText } = require("../middleware/security");
const { getAllListings, RELIGIONS } = require("../services/dataStore");

// GET /dashboard
router.get("/dashboard", requireAuth, async (req, res, next) => {
    try {
        const allListings = await getAllListings();
        const userDoc = mongoose.connection.readyState === 1
            ? await User.findById(req.user._id)
            : req.user;

        const savedSlugs = new Set((userDoc.savedDestinations || []).map(String));
        const favSlugs = new Set((userDoc.favorites || []).map(String));

        const savedPlaces = allListings.filter(l => savedSlugs.has(l.slug) || savedSlugs.has(String(l._id)));
        const favoritePlaces = allListings.filter(l => favSlugs.has(l.slug) || favSlugs.has(String(l._id)));

        res.render("users/dashboard.ejs", {
            pageTitle: "My Pilgrimage Dashboard | India Pilgrimage",
            pageDescription: "Manage your profile, saved sacred destinations, favourites, and pilgrimage itineraries.",
            profile: userDoc,
            savedPlaces,
            favoritePlaces,
            itineraries: (userDoc.savedItineraries || []).slice().reverse(),
            religions: RELIGIONS
        });
    } catch (err) {
        next(err);
    }
});

// POST /dashboard/profile - Update display name, home city, preferred traditions
router.post("/dashboard/profile", requireAuth, async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            req.session.flash = { type: "error", message: "Database unavailable. Profile could not be saved." };
            return res.redirect("/dashboard");
        }
        const displayName = cleanText(req.body.displayName, 80);
        const homeCity = cleanText(req.body.homeCity, 80);
        let preferredTraditions = req.body.preferredTraditions || [];
        if (!Array.isArray(preferredTraditions)) preferredTraditions = [preferredTraditions];
        const validNames = new Set(RELIGIONS.map(r => r.name));
        preferredTraditions = preferredTraditions.filter(t => validNames.has(t));

        await User.findByIdAndUpdate(req.user._id, {
            $set: { displayName, homeCity, preferredTraditions }
        });

        req.session.flash = { type: "success", message: "Profile updated successfully." };
        res.redirect("/dashboard");
    } catch (err) {
        next(err);
    }
});

// POST /api/user/toggle-save - Save or unsave a destination
router.post("/api/user/toggle-save", requireAuth, async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ error: "Database connection required to save destinations." });
        }
        const slug = cleanText(req.body.slug, 100);
        const kind = req.body.kind === "favorite" ? "favorites" : "savedDestinations";
        if (!slug) return res.status(400).json({ error: "Destination identifier is required." });

        const user = await User.findById(req.user._id);
        const list = user[kind] || [];
        const exists = list.includes(slug);
        if (exists) {
            user[kind] = list.filter(item => item !== slug);
        } else {
            if (list.length >= 100) {
                return res.status(400).json({ error: "You have reached the maximum of 100 saved entries." });
            }
            user[kind].push(slug);
        }
        await user.save();

        res.json({ success: true, saved: !exists, count: user[kind].length, kind });
    } catch (err) {
        next(err);
    }
});

// POST /api/user/itineraries - Save an itinerary or budget estimate
router.post("/api/user/itineraries", requireAuth, async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ error: "Database connection required to save itineraries." });
        }
        const title = cleanText(req.body.title, 140);
        const destination = cleanText(req.body.destination, 140);
        const religion = cleanText(req.body.religion, 60) || "Multi-Faith";
        const days = Math.max(1, Math.min(30, Number(req.body.days) || 3));
        const travelers = Math.max(1, Math.min(50, Number(req.body.travelers) || 2));
        const estimatedBudget = Math.max(0, Number(req.body.estimatedBudget) || 0);
        const notes = cleanText(req.body.notes, 6000);
        const source = ["ai", "circuit", "budget", "manual"].includes(req.body.source) ? req.body.source : "manual";

        if (!title) return res.status(400).json({ error: "Itinerary title is required." });

        const user = await User.findById(req.user._id);
        if ((user.savedItineraries || []).length >= 50) {
            return res.status(400).json({ error: "Maximum of 50 saved itineraries reached. Delete an older one first." });
        }

        user.savedItineraries.push({ title, destination, religion, days, travelers, estimatedBudget, notes, source });
        await user.save();

        res.json({ success: true, itinerary: user.savedItineraries[user.savedItineraries.length - 1] });
    } catch (err) {
        next(err);
    }
});

// POST /dashboard/itineraries/:id/delete - Delete a saved itinerary
router.post("/dashboard/itineraries/:id/delete", requireAuth, async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            req.session.flash = { type: "error", message: "Database unavailable." };
            return res.redirect("/dashboard");
        }
        const itId = req.params.id;
        await User.findByIdAndUpdate(req.user._id, {
            $pull: { savedItineraries: { _id: itId } }
        });
        req.session.flash = { type: "info", message: "Itinerary removed from your dashboard." };
        res.redirect("/dashboard");
    } catch (err) {
        next(err);
    }
});

module.exports = router;
