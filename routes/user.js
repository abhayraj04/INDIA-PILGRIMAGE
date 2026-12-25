// routes/user.js
// Secure Passport.js authentication: signup, login, logout, validation, rate limiting, persistent sessions.

const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const mongoose = require("mongoose");
const { authLimiter, cleanText } = require("../middleware/security");

function isDbReady() {
    return mongoose.connection.readyState === 1;
}

// Keep legacy typo URL redirected cleanly
router.get("/singup", (req, res) => res.redirect(301, "/signup"));
router.post("/singup", (req, res) => res.redirect(307, "/signup"));

// GET /signup
router.get("/signup", (req, res) => {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return res.redirect("/dashboard");
    }
    res.render("users/signup.ejs", {
        pageTitle: "Create Account | India Pilgrimage",
        pageDescription: "Create your free India Pilgrimage account to save sacred destinations, favourite shrines, and pilgrimage itineraries.",
        dbReady: isDbReady()
    });
});

// POST /signup
router.post("/signup", authLimiter, async (req, res, next) => {
    try {
        if (!isDbReady()) {
            req.session.flash = {
                type: "error",
                message: "User registration requires an active MongoDB connection (configure MONGODB_URI). You can still explore all destinations, circuits, maps, budget planner, and AI guide freely!"
            };
            return res.redirect("/signup");
        }

        const username = cleanText(req.body.username, 40).toLowerCase();
        const email = cleanText(req.body.email, 120).toLowerCase();
        const displayName = cleanText(req.body.displayName || req.body.username, 80);
        const password = typeof req.body.password === "string" ? req.body.password : "";

        if (!username || username.length < 3 || !/^[a-z0-9._-]+$/.test(username)) {
            req.session.flash = { type: "error", message: "Username must be at least 3 characters (letters, numbers, dots, underscores, hyphens only)." };
            return res.redirect("/signup");
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            req.session.flash = { type: "error", message: "Please provide a valid email address." };
            return res.redirect("/signup");
        }
        if (password.length < 8) {
            req.session.flash = { type: "error", message: "Password must be at least 8 characters long." };
            return res.redirect("/signup");
        }

        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            req.session.flash = { type: "error", message: "An account with that email address already exists. Please sign in." };
            return res.redirect("/signup");
        }

        const newUser = new User({ username, email, displayName });
        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.session.flash = { type: "success", message: `Welcome to India Pilgrimage, ${registeredUser.displayName || registeredUser.username}!` };
            res.redirect("/dashboard");
        });
    } catch (err) {
        console.error("Signup error:", err.message);
        req.session.flash = {
            type: "error",
            message: err.message && err.message.includes("already exists")
                ? err.message
                : "Could not create your account. Please check your details and try again."
        };
        res.redirect("/signup");
    }
});

// GET /login
router.get("/login", (req, res) => {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return res.redirect("/dashboard");
    }
    res.render("users/login.ejs", {
        pageTitle: "Sign In | India Pilgrimage",
        pageDescription: "Sign in to manage your saved pilgrimage destinations, favourite shrines, and personalized itineraries.",
        dbReady: isDbReady()
    });
});

// POST /login
router.post("/login", authLimiter, (req, res, next) => {
    if (!isDbReady()) {
        req.session.flash = {
            type: "error",
            message: "Sign-in requires an active MongoDB connection (configure MONGODB_URI). All discovery, map, AI, and budget tools remain available!"
        };
        return res.redirect("/login");
    }

    passport.authenticate("local", (err, user, info) => {
        if (err) return next(err);
        if (!user) {
            req.session.flash = {
                type: "error",
                message: (info && info.message) || "Invalid username or password. Please try again."
            };
            return res.redirect("/login");
        }
        req.login(user, (loginErr) => {
            if (loginErr) return next(loginErr);
            const redirectTo = req.session.returnTo && req.session.returnTo.startsWith("/") && !req.session.returnTo.startsWith("//")
                ? req.session.returnTo
                : "/dashboard";
            delete req.session.returnTo;
            req.session.flash = { type: "success", message: `Welcome back, ${user.displayName || user.username}!` };
            res.redirect(redirectTo);
        });
    })(req, res, next);
});

// POST /logout (primary CSRF-safe logout) & GET /logout fallback
function performLogout(req, res, next) {
    req.logout((err) => {
        if (err) return next(err);
        if (req.session) {
            req.session.flash = { type: "info", message: "You have been signed out safely." };
        }
        res.redirect("/");
    });
}
router.post("/logout", performLogout);
router.get("/logout", performLogout);

module.exports = router;
