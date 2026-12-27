if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const session = require("express-session");
const ejsMate = require("ejs-mate");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

let compression = null;
let MongoStore = null;
try { compression = require("compression"); } catch (_) {}
try {
    const cm = require("connect-mongo");
    MongoStore = cm.MongoStore || cm.default || cm;
} catch (_) {}

const {
    securityHeaders,
    apiLimiter,
    attachCsrfToken,
    verifyCsrfToken,
    cleanText
} = require("./middleware/security");

const { INDIAN_CITIES } = require("./data/cities");
const {
    getAllListings,
    getBalancedFeatured,
    getMultiFaithCities,
    getDataDiagnostics,
    getReligionCounts,
    getStateCounts,
    getUniqueStates,
    RELIGIONS,
    CIRCUITS
} = require("./services/dataStore");

const userRouter = require("./routes/user.js");
const dashboardRouter = require("./routes/dashboard.js");
const budgetRoutes = require("./routes/budget.js");
const aiRoutes = require("./routes/ai.js");
const religionRoutes = require("./routes/religion.js");
const circuitRoutes = require("./routes/circuit.js");
const listingRoutes = require("./routes/listing.js");

// Trust Vercel / reverse proxy for accurate HTTPS & IP rate-limiting
app.set("trust proxy", 1);

// MongoDB Connection with reuse for serverless environments
const MONGO_URL = process.env.MONGODB_URI || process.env.MONGO_URL || (process.env.VERCEL ? null : "mongodb://127.0.0.1:27017/visit");
let dbPromise = null;

async function connectDB() {
    if (!MONGO_URL) return;
    if (mongoose.connection.readyState === 1) return;
    if (dbPromise) return dbPromise;
    dbPromise = mongoose
        .connect(MONGO_URL, {
            serverSelectionTimeoutMS: 3500,
            maxPoolSize: 5
        })
        .then(() => {
            console.log("Connected to MongoDB");
        })
        .catch((err) => {
            console.warn("MongoDB unavailable (using catalog fallback):", err.message);
            dbPromise = null;
        });
    return dbPromise;
}

if (MONGO_URL) {
    connectDB();
}

// Locate views & public directories robustly across local and Vercel serverless environments
let viewsDir = path.join(__dirname, "views");
if (!fs.existsSync(viewsDir)) viewsDir = path.join(process.cwd(), "views");
if (!fs.existsSync(viewsDir)) viewsDir = path.join(__dirname, "../views");

let publicDir = path.join(__dirname, "public");
if (!fs.existsSync(publicDir)) publicDir = path.join(process.cwd(), "public");
if (!fs.existsSync(publicDir)) publicDir = path.join(__dirname, "../public");

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", viewsDir);

// Security, Compression, Static Assets
app.use(securityHeaders());
if (compression) app.use(compression());
app.disable("x-powered-by");

app.use(
    express.static(publicDir, {
        maxAge: process.env.NODE_ENV === "production" ? "7d" : "0",
        etag: true,
        setHeaders: (res, filePath) => {
            if (/\.(css|js)$/i.test(filePath) || filePath.endsWith("sw.js")) {
                res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
            }
        }
    })
);

app.use(express.urlencoded({ extended: true, limit: "200kb" }));
app.use(express.json({ limit: "200kb" }));

// Session configuration with MongoStore persistence when MONGO_URL is available
const sessionSecret =
    process.env.SESSION_SECRET ||
    process.env.SECRET ||
    crypto.createHash("sha256").update(`${process.cwd()}-india-pilgrimage-session`).digest("hex");

const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

const sessionOptions = {
    name: "ip.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    proxy: isProd,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: isProd ? "auto" : false,
        maxAge: 7 * 24 * 60 * 60 * 1000
    }
};

const explicitMongoUrl = process.env.MONGODB_URI || process.env.MONGO_URL || "";
if (explicitMongoUrl && MongoStore && typeof MongoStore.create === "function") {
    try {
        sessionOptions.store = MongoStore.create({
            mongoUrl: explicitMongoUrl,
            collectionName: "sessions",
            ttl: 7 * 24 * 60 * 60,
            autoRemove: "native",
            mongoOptions: { serverSelectionTimeoutMS: 3500 },
            crypto: { secret: sessionSecret.slice(0, 32) }
        });
    } catch (err) {
        console.warn("MongoStore unavailable, using default session store:", err.message);
    }
}

app.use(session(sessionOptions));

// Passport Authentication
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Locals, Flash Messages, CSRF, Global Nav Data
app.use(attachCsrfToken);
app.use((req, res, next) => {
    const baseUrl = process.env.SITE_URL || "https://india-pilgrimage.vercel.app";
    res.locals.currUser = req.user || null;
    res.locals.currentPath = req.path;
    res.locals.siteUrl = baseUrl;
    res.locals.canonicalUrl = `${baseUrl}${req.path === "/" ? "" : req.path}`;
    res.locals.navReligions = RELIGIONS;
    res.locals.indianCities = INDIAN_CITIES;
    res.locals.flash = req.session && req.session.flash ? req.session.flash : null;
    if (req.session && req.session.flash) delete req.session.flash;
    res.locals.pageTitle = "AIKYA — Discover India's Sacred Heritage";
    res.locals.pageDescription = "One Land. Many Faiths. One Journey. Explore Hinduism, Islam, Sikhism, Christianity, Buddhism, Jainism, Parsi, Jewish, and Bahá'í pilgrimage sites across India.";
    res.locals.ogImage = `${baseUrl}/photo/hero-multifaith.jpg`;
    next();
});

// Apply gentle rate limiting on API routes and CSRF verification on state-changing requests
app.use("/api", apiLimiter);
app.use(verifyCsrfToken);

// Health endpoint (non-sensitive operational diagnostics including real destination counts)
app.get("/api/health", async (req, res) => {
    const diag = await getDataDiagnostics();
    res.json({
        status: "ok",
        app: "AIKYA",
        dbConnected: diag.dbConnected,
        dataSource: diag.source,
        rawDbCount: diag.rawDbCount,
        initDataCount: diag.initDataCount,
        totalUniquePlaces: diag.totalUnique,
        byReligion: diag.byReligion,
        timestamp: new Date().toISOString()
    });
});

// SEO: robots.txt
app.get("/robots.txt", (req, res) => {
    const baseUrl = process.env.SITE_URL || `${req.protocol}://${req.get("host")}`;
    res.type("text/plain").send(
        `User-agent: *\nAllow: /\nDisallow: /dashboard\nDisallow: /api/\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
});

// SEO: Dynamic sitemap.xml
app.get("/sitemap.xml", async (req, res, next) => {
    try {
        const baseUrl = process.env.SITE_URL || `${req.protocol}://${req.get("host")}`;
        const listings = await getAllListings();
        const staticUrls = [
            "/", "/listings", "/religions", "/circuits", "/unity",
            "/maps", "/planner", "/festivals", "/etiquette", "/ai-guide", "/budget"
        ];
        const urls = [
            ...staticUrls.map(u => ({ loc: `${baseUrl}${u}`, priority: u === "/" ? "1.0" : "0.8" })),
            ...RELIGIONS.map(r => ({ loc: `${baseUrl}/religions/${r.slug}`, priority: "0.9" })),
            ...CIRCUITS.map(c => ({ loc: `${baseUrl}/circuits/${c.slug}`, priority: "0.85" })),
            ...listings.map(l => ({ loc: `${baseUrl}/listings/${encodeURIComponent(l.slug)}`, priority: l.featured ? "0.8" : "0.6" }))
        ];

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
            .map(u => `  <url><loc>${u.loc}</loc><priority>${u.priority}</priority></url>`)
            .join("\n")}\n</urlset>`;
        res.type("application/xml").send(xml);
    } catch (err) {
        next(err);
    }
});

// Homepage
app.get("/", async (req, res, next) => {
    try {
        const [all, featured] = await Promise.all([
            getAllListings(),
            getBalancedFeatured(1)
        ]);
        const counts = getReligionCounts(all);
        const stateCounts = getStateCounts(all).filter(s => s.state !== "India");
        const states = getUniqueStates(all);

        // Real balanced selections for Historical/Hidden & Recently Added sections
        const hiddenGems = all.filter(i =>
            ["Tabo Monastery", "Phugtal Monastery (Zanskar)", "Chendamangalam Synagogue", "Sanjan Stambh Memorial", "Cheraman Juma Masjid (Kodungallur)", "Kailasanathar Temple (Kanchipuram)", "Jageshwar Dham", "Sittanavasal Jain Caves"].includes(i.title)
        ).slice(0, 8);

        const recentlyAdded = all.filter(i =>
            ["Sabarmati Ashram (Ahmedabad)", "Maghar (Kabir Samadhi & Mazar)", "Shanti Stupa (Leh)", "Do Drul Chorten Stupa (Gangtok)", "Magen David Synagogue (Mumbai / Byculla)", "Judah Hyam Synagogue (New Delhi)", "Gurdwara Pathar Sahib (Leh)", "St. Aloysius Chapel (Mangaluru)"].includes(i.title)
        ).slice(0, 8);

        res.render("listings/home.ejs", {
            pageTitle: "AIKYA — Discover India's Sacred Heritage",
            pageDescription: "One Land. Many Faiths. One Journey. Explore Hinduism, Islam, Sikhism, Christianity, Buddhism, Jainism, Zoroastrianism, Judaism, Bahá'í Faith, and Interfaith heritage across India.",
            religions: RELIGIONS,
            religionCounts: counts,
            featuredPlaces: featured.slice(0, 10),
            unityCities: getMultiFaithCities(all, 3).slice(0, 6),
            hiddenGems,
            recentlyAdded,
            topStates: stateCounts.slice(0, 12),
            circuits: CIRCUITS.slice(0, 6),
            totalPlaces: all.length,
            totalStates: states.filter(s => s !== "India").length
        });
    } catch (err) {
        next(err);
    }
});

// Interactive Maps Explorer
app.get("/maps", async (req, res, next) => {
    try {
        const all = await getAllListings();
        const religionFilter = cleanText(req.query.religion || "all", 50);
        const stateFilter = cleanText(req.query.state || "all", 60);
        const circuitFilter = cleanText(req.query.circuit || "", 60);
        res.render("maps.ejs", {
            pageTitle: "Interactive Sacred Map of India | AIKYA",
            pageDescription: "Explore pilgrimage sites across all religions on an interactive map of India with state filters, map/list toggle, circuit routes, and navigation links.",
            religions: RELIGIONS,
            states: getUniqueStates(all).filter(s => s !== "India"),
            circuits: CIRCUITS,
            initialReligion: religionFilter,
            initialState: stateFilter,
            initialCircuit: circuitFilter
        });
    } catch (err) {
        next(err);
    }
});

// Custom Multi-Stop Journey Builder
app.get("/planner", async (req, res, next) => {
    try {
        const all = await getAllListings();
        res.render("planner.ejs", {
            pageTitle: "Custom Multi-Stop Trip Planner | AIKYA",
            pageDescription: "Combine any sacred destinations across all religions into one custom route with live Leaflet mapping, approximate distances, AI itineraries, and budget estimates.",
            totalPlaces: all.length
        });
    } catch (err) {
        next(err);
    }
});

// Multi-Faith Festivals & Sacred Calendar
app.get("/festivals", (req, res) => {
    res.render("festivals.ejs", {
        pageTitle: "Multi-Faith Sacred Calendar & Festivals | AIKYA",
        pageDescription: "Explore major festivals and observances across Hinduism, Islam, Sikhism, Christianity, Buddhism, Jainism, Parsi, Jewish, and Bahá'í traditions in India.",
        religions: RELIGIONS
    });
});

// Universal Sacred Etiquette Guide
app.get("/etiquette", (req, res) => {
    res.render("etiquette.ejs", {
        pageTitle: "Universal Sacred Etiquette & Respect Guide | AIKYA",
        pageDescription: "Practical, respectful visitor guidelines for temples, mosques, dargahs, gurdwaras, churches, monasteries, Jain tirthas, fire temples, synagogues, and the Lotus Temple.",
        religions: RELIGIONS
    });
});

// One City, Many Faiths — Real Multi-Faith Unity Hub
app.get("/unity", async (req, res, next) => {
    try {
        const all = await getAllListings();
        const cities = getMultiFaithCities(all, 3);
        res.render("unity.ejs", {
            pageTitle: "One City, Many Faiths — Shared Sacred Heritage | AIKYA",
            pageDescription: "Explore Indian cities where temples, mosques, dargahs, gurdwaras, churches, monasteries, Jain tirthas, fire temples, synagogues, and Bahá'í centres stand side-by-side.",
            cities,
            totalPlaces: all.length
        });
    } catch (err) {
        next(err);
    }
});

// Mount Feature Routers
app.use("/", userRouter);
app.use("/", dashboardRouter);
app.use("/budget", budgetRoutes);
app.use("/", aiRoutes);
app.use("/", religionRoutes);
app.use("/", circuitRoutes);
app.use("/", listingRoutes);

// 404 Handler
app.use((req, res) => {
    if (req.path.startsWith("/api/")) {
        return res.status(404).json({ error: "API endpoint not found." });
    }
    res.status(404).render("errors/404.ejs", {
        pageTitle: "Page Not Found | AIKYA",
        message: "The page you are looking for could not be found."
    });
});

// Global Error Handler (never leaks internals in production)
app.use((err, req, res, next) => {
    console.error("Application Error:", err.stack || err.message || err);
    if (req.path.startsWith("/api/")) {
        return res.status(500).json({ error: "An unexpected server error occurred." });
    }
    res.status(500).render("errors/500.ejs", {
        pageTitle: "Something Went Wrong | AIKYA",
        message: isProd
            ? "We encountered a temporary issue while loading this page. Please try again in a moment."
            : (err.message || "Unexpected server error")
    });
});

// Local listener (skipped on Vercel serverless)
const PORT = process.env.PORT || 8080;
if (require.main === module && !process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`AIKYA server running on http://localhost:${PORT}`);
    });
}

module.exports = app;
