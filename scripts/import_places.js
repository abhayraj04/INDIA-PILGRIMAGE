// scripts/import_places.js
// Safe, dry-run-by-default, non-destructive MongoDB importer for future large JSON datasets (e.g. 1,800+ places).
// Usage:
//   node scripts/import_places.js path/to/places.json              (dry run — validates & previews counts)
//   node scripts/import_places.js path/to/places.json --commit     (upserts ONLY new unique places into MONGODB_URI)
// Never deletes, overwrites, or resets existing MongoDB records!

if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Listing = require("../models/listing");
const { enrichItem } = require("../data/catalog");

async function main() {
    const fileArg = process.argv[2];
    const shouldCommit = process.argv.includes("--commit");

    if (!fileArg) {
        console.log("Usage: node scripts/import_places.js <path-to-json> [--commit]");
        console.log("Dry-run by default. Pass --commit with MONGODB_URI set to insert new unique records safely.");
        process.exit(0);
    }

    const fullPath = path.resolve(fileArg);
    if (!fs.existsSync(fullPath)) {
        console.error("File not found:", fullPath);
        process.exit(1);
    }

    const raw = JSON.parse(fs.readFileSync(fullPath, "utf8"));
    const items = Array.isArray(raw) ? raw : (Array.isArray(raw.data) ? raw.data : []);
    if (!items.length) {
        console.error("JSON file must contain an array of destination objects (or { data: [...] }).");
        process.exit(1);
    }

    const enriched = items.filter(x => x && x.title).map((x, idx) => {
        const doc = enrichItem(x, idx);
        doc.verificationSource = x.verificationSource || `Imported from ${path.basename(fullPath)}`;
        delete doc._id;
        delete doc.religionSlug;
        delete doc.faithIcon;
        delete doc.accent;
        return doc;
    });

    const seen = new Set();
    const unique = enriched.filter(d => {
        const k = `${d.title.toLowerCase().trim()}|${(d.state || "").toLowerCase().trim()}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
    });

    console.log(`Parsed ${items.length} raw records -> ${unique.length} valid unique records.`);
    if (!shouldCommit) {
        console.log("DRY RUN COMPLETE. Re-run with --commit to insert new unique records safely into MongoDB.");
        return;
    }

    const mongoUrl = process.env.MONGODB_URI || process.env.MONGO_URL;
    if (!mongoUrl) {
        console.error("MONGODB_URI is required when using --commit.");
        process.exit(1);
    }

    await mongoose.connect(mongoUrl, { serverSelectionTimeoutMS: 5000 });
    const existing = await Listing.find({}, "title state slug").lean();
    const existingKeys = new Set(existing.map(d => `${String(d.title || "").toLowerCase().trim()}|${String(d.state || "").toLowerCase().trim()}`));
    const existingSlugs = new Set(existing.map(d => String(d.slug || "").toLowerCase()));

    const toInsert = unique.filter(d => {
        const k = `${d.title.toLowerCase().trim()}|${(d.state || "").toLowerCase().trim()}`;
        return !existingKeys.has(k) && !existingSlugs.has(d.slug);
    });

    console.log(`Existing DB docs: ${existing.length} (untouched) | New unique records to insert: ${toInsert.length}`);
    if (toInsert.length > 0) {
        await Listing.insertMany(toInsert, { ordered: false });
        console.log(`Inserted ${toInsert.length} new destinations cleanly.`);
    }
    await mongoose.connection.close();
}

main().catch(err => {
    console.error("Import error:", err.message);
    process.exit(1);
});
