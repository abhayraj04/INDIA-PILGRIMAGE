// middleware/security.js
// Production security headers, rate limiting, CSRF protection, and sanitization helpers.

const crypto = require("crypto");

// Optional dependencies loaded safely so app stays resilient even before install
let helmet = null;
let rateLimit = null;
try { helmet = require("helmet"); } catch (_) {}
try {
    const erl = require("express-rate-limit");
    rateLimit = erl.rateLimit || erl.default || erl;
} catch (_) {}

function securityHeaders() {
    if (helmet) {
        return helmet({
            contentSecurityPolicy: {
                useDefaults: true,
                directives: {
                    defaultSrc: ["'self'"],
                    scriptSrc: [
                        "'self'",
                        "'unsafe-inline'",
                        "https://cdn.jsdelivr.net",
                        "https://cdnjs.cloudflare.com",
                        "https://unpkg.com"
                    ],
                    scriptSrcAttr: ["'unsafe-inline'"],
                    styleSrc: [
                        "'self'",
                        "'unsafe-inline'",
                        "https://fonts.googleapis.com",
                        "https://cdn.jsdelivr.net",
                        "https://cdnjs.cloudflare.com",
                        "https://unpkg.com"
                    ],
                    fontSrc: [
                        "'self'",
                        "data:",
                        "https://fonts.gstatic.com",
                        "https://cdn.jsdelivr.net",
                        "https://cdnjs.cloudflare.com"
                    ],
                    imgSrc: [
                        "'self'",
                        "data:",
                        "blob:",
                        "https:",
                        "http:"
                    ],
                    connectSrc: [
                        "'self'",
                        "https://*.tile.openstreetmap.org",
                        "https://api.open-meteo.com",
                        "https://cdn.jsdelivr.net",
                        "https://unpkg.com"
                    ],
                    frameSrc: ["'self'", "https://www.google.com", "https://maps.google.com"],
                    objectSrc: ["'none'"],
                    upgradeInsecureRequests: process.env.NODE_ENV === "production" ? [] : null
                }
            },
            crossOriginEmbedderPolicy: false,
            crossOriginResourcePolicy: { policy: "cross-origin" },
            referrerPolicy: { policy: "strict-origin-when-cross-origin" }
        });
    }

    // Minimal safe fallback headers
    return (req, res, next) => {
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader("X-Frame-Options", "SAMEORIGIN");
        res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
        res.setHeader("Permissions-Policy", "camera=(), geolocation=(self)");
        next();
    };
}

// Create rate limiter with safe in-memory fallback
function createLimiter({ windowMs, max, message }) {
    if (rateLimit) {
        return rateLimit({
            windowMs,
            max,
            standardHeaders: true,
            legacyHeaders: false,
            message: { error: message }
        });
    }

    // Lightweight sliding-window fallback
    const hits = new Map();
    return (req, res, next) => {
        const key = req.ip || "local";
        const now = Date.now();
        const entry = hits.get(key) || { count: 0, start: now };
        if (now - entry.start > windowMs) {
            entry.count = 0;
            entry.start = now;
        }
        entry.count += 1;
        hits.set(key, entry);
        if (hits.size > 5000) hits.clear();
        if (entry.count > max) {
            return res.status(429).json({ error: message });
        }
        next();
    };
}

const aiLimiter = createLimiter({
    windowMs: 15 * 60 * 1000,
    max: 40,
    message: "Too many AI requests. Please wait a few minutes before asking again."
});

const authLimiter = createLimiter({
    windowMs: 15 * 60 * 1000,
    max: 25,
    message: "Too many authentication attempts. Please try again in 15 minutes."
});

const apiLimiter = createLimiter({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: "Too many requests. Please slow down and try again shortly."
});

// Session-backed CSRF token middleware
function attachCsrfToken(req, res, next) {
    if (!req.session) {
        res.locals.csrfToken = "";
        return next();
    }
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(24).toString("hex");
    }
    res.locals.csrfToken = req.session.csrfToken;
    next();
}

function verifyCsrfToken(req, res, next) {
    // Allow safe methods
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();

    // Only enforce when session exists and token has been issued
    const expected = req.session && req.session.csrfToken;
    if (!expected) return next();

    const provided =
        (req.body && req.body._csrf) ||
        req.headers["x-csrf-token"] ||
        req.headers["csrf-token"];

    if (!provided || typeof provided !== "string") {
        // Check if JSON API request
        if (req.path.startsWith("/api/") || req.xhr || (req.headers.accept && req.headers.accept.includes("application/json"))) {
            return res.status(403).json({ error: "Invalid or missing security token. Please refresh the page." });
        }
        if (req.session) {
            req.session.flash = { type: "error", message: "Your session token expired. Please try submitting the form again." };
        }
        return res.redirect(req.get("Referrer") || "/");
    }

    const expectedBuf = Buffer.from(expected, "utf8");
    const providedBuf = Buffer.from(provided, "utf8");
    const matches = expectedBuf.length === providedBuf.length && crypto.timingSafeEqual(expectedBuf, providedBuf);

    if (!matches) {
        if (req.path.startsWith("/api/") || req.xhr || (req.headers.accept && req.headers.accept.includes("application/json"))) {
            return res.status(403).json({ error: "Security token mismatch. Please refresh and try again." });
        }
        if (req.session) {
            req.session.flash = { type: "error", message: "Invalid security token. Please try again." };
        }
        return res.redirect(req.get("Referrer") || "/");
    }

    next();
}

// Sanitize simple text fields
function cleanText(val, maxLen = 200) {
    if (typeof val !== "string") return "";
    return val.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLen);
}

// Require authentication middleware
function requireAuth(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    if (req.path.startsWith("/api/") || (req.headers.accept && req.headers.accept.includes("application/json"))) {
        return res.status(401).json({ error: "Please sign in to save items to your pilgrimage account." });
    }
    if (req.session) {
        req.session.returnTo = req.originalUrl;
        req.session.flash = { type: "info", message: "Please sign in to access your pilgrimage dashboard." };
    }
    res.redirect("/login");
}

// Escape regex user input
function escapeRegex(text) {
    return String(text || "").replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}

// Validate safe external URL
function safeUrl(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
            return parsed.href;
        }
    } catch (_) {}
    return "";
}

module.exports = {
    securityHeaders,
    aiLimiter,
    authLimiter,
    apiLimiter,
    attachCsrfToken,
    verifyCsrfToken,
    cleanText,
    requireAuth,
    escapeRegex,
    safeUrl
};
