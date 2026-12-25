// init/index.js
// Seeds MongoDB with the cleaned, deduplicated, enriched multi-religion catalog.
if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const { CATALOG } = require("../data/catalog.js");

const MONGO_URL = process.env.MONGODB_URI || process.env.MONGO_URL || "mongodb://127.0.0.1:27017/visit";

async function seedDatabase() {
    try {
        await mongoose.connect(MONGO_URL, { serverSelectionTimeoutMS: 5000 });
        console.log("Connected to MongoDB for seeding...");

        const prepared = CATALOG.map(({ _id, religionSlug, faithIcon, accent, ...rest }) => ({
            ...rest,
            faith: rest.religion
        }));

        await Listing.deleteMany({});
        const inserted = await Listing.insertMany(prepared, { ordered: false });
        console.log(`Database initialized with ${inserted.length} enriched multi-faith pilgrimage destinations.`);
    } catch (err) {
        console.error("Seeding error:", err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close().catch(() => {});
    }
}

seedDatabase();
