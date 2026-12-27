// routes/ai.js
const express = require("express");
const router = express.Router();
const { getAIResponse, getAIStatus } = require("../services/aiService");
const { aiLimiter, cleanText } = require("../middleware/security");
const { RELIGIONS, CIRCUITS } = require("../services/dataStore");

// GET /ai-guide - Dedicated Inclusive AI Pilgrimage Assistant
router.get("/ai-guide", (req, res) => {
    const dest = cleanText(req.query.destination || "", 120);
    const promptParam = cleanText(req.query.prompt || "", 400);
    const initialPrompt = promptParam || (dest ? `Create a respectful, practical pilgrimage itinerary and visitor guide for ${dest}` : "");
    const status = getAIStatus();

    res.render("ai-guide", {
        pageTitle: "Divya Yatra AI — Multi-Faith Pilgrimage Planner | India Pilgrimage",
        pageDescription: "Plan inclusive pilgrimage itineraries across Hinduism, Islam, Sikhism, Christianity, Buddhism, Jainism, Parsi, Jewish, and Bahá'í heritage sites in India.",
        initialPrompt,
        initialDestination: dest,
        hasGeminiKey: status.hasGemini,
        hasOpenAIKey: status.hasOpenAI,
        aiMode: status.mode,
        religions: RELIGIONS,
        circuits: CIRCUITS
    });
});

function sanitizeUserLocation(raw) {
    if (!raw || typeof raw !== "object") return null;
    const lat = Number(raw.lat);
    const lng = Number(raw.lng);
    if (Number.isNaN(lat) || Number.isNaN(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
        return null;
    }
    return {
        city: cleanText(raw.city || raw.name || "Your Location", 60),
        state: cleanText(raw.state || "", 60),
        lat,
        lng
    };
}

// POST /api/ai-chat - Handles chat queries for full page & floating widget
router.post("/api/ai-chat", aiLimiter, async (req, res) => {
    try {
        const message = cleanText(req.body && req.body.message, 1500);
        const history = Array.isArray(req.body && req.body.history) ? req.body.history.slice(-8) : [];
        const userLocation = sanitizeUserLocation(req.body && req.body.userLocation);

        if (!message) {
            return res.status(400).json({ error: "Please enter a question about a destination, religion, circuit, or travel plan." });
        }

        const result = await getAIResponse(message, history, userLocation);
        res.json({
            success: true,
            reply: result.text,
            provider: result.provider,
            model: result.model,
            timestamp: new Date().toISOString()
        });
    } catch (err) {
        console.error("AI Chat Route Error:", err);
        res.status(500).json({
            error: "Unable to generate a response right now. Please try again in a moment."
        });
    }
});

// POST /api/ai-itinerary - Structured Multi-Faith Itinerary Generator
router.post("/api/ai-itinerary", aiLimiter, async (req, res) => {
    try {
        const destination = cleanText(req.body && req.body.destination, 140);
        const tradition = cleanText(req.body && req.body.tradition, 60) || "Inclusive / Any Tradition";
        const days = Math.max(1, Math.min(21, Number(req.body && req.body.days) || 3));
        const travelers = Math.max(1, Math.min(30, Number(req.body && req.body.travelers) || 2));
        const budgetType = cleanText(req.body && req.body.budgetType, 40) || "Standard";
        const pace = cleanText(req.body && req.body.pace, 40) || "Peaceful";
        const specialNeeds = cleanText(req.body && req.body.specialNeeds, 80) || "None";
        const userLocation = sanitizeUserLocation(req.body && req.body.userLocation);

        if (!destination) {
            return res.status(400).json({ error: "Please specify a destination or pilgrimage circuit." });
        }

        const originLine = userLocation ? `- Starting Location / Origin: ${userLocation.city}${userLocation.state ? ", " + userLocation.state : ""}\n` : "";
        const customPrompt = `Build a clear, respectful, practical day-by-day pilgrimage itinerary for:
${originLine}- Destination / Circuit: ${destination}
- Religious / Spiritual Tradition: ${tradition}
- Duration: ${days} day(s)
- Travellers: ${travelers}
- Budget Preference: ${budgetType}
- Pace: ${pace}
- Accessibility / Special Considerations: ${specialNeeds}

Include:
1. Day-by-day schedule tailored to the tradition's respectful visiting rhythms and any day-of-week closures.
2. Dress code, head covering, footwear, photography, and entry-rule etiquette.
3. Nearest rail, airport, and road connections${userLocation ? ` starting from ${userLocation.city}` : ""} (note clearly to verify live schedules).
4. Suitable accommodation types (dharamshala, sarai, ashram, retreat, budget/mid-range/premium hotel) and dining options (Langar, Annadanam, bhojanshala, local vegetarian/regional eateries).
5. Specific comfort advice for: ${specialNeeds}.
Do not invent live prices or unverified timings — clearly advise confirming with official local portals.`;

        const result = await getAIResponse(customPrompt, [], userLocation);
        res.json({
            success: true,
            destination,
            days,
            itinerary: result.text,
            provider: result.provider,
            model: result.model,
            timestamp: new Date().toISOString()
        });
    } catch (err) {
        console.error("AI Itinerary Route Error:", err);
        res.status(500).json({
            error: "Unable to create your itinerary right now. Please try again shortly."
        });
    }
});

module.exports = router;
