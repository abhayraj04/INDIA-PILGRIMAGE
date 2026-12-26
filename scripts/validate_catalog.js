// scripts/validate_catalog.js
// Validates catalog completeness, uniqueness, required fields, coordinates, and religion counts.
const { CATALOG, getReligionCounts, getStateCounts, getCategoryCounts } = require("../data/catalog");

const required = ["slug", "title", "religion", "state", "city", "description", "image", "verificationSource"];
const seenSlugs = new Set();
const seenComposite = new Set();
const issues = [];

for (const item of CATALOG) {
    for (const f of required) {
        if (!item[f] || String(item[f]).trim() === "") {
            issues.push(`Missing ${f} on "${item.title || item.slug}"`);
        }
    }
    if (seenSlugs.has(item.slug)) issues.push(`Duplicate slug: ${item.slug}`);
    seenSlugs.add(item.slug);

    const key = `${item.title.toLowerCase().trim()}|${(item.state || "").toLowerCase().trim()}`;
    if (seenComposite.has(key)) issues.push(`Duplicate (title|state): ${key}`);
    seenComposite.add(key);

    if (!item.coordinates || typeof item.coordinates.lat !== "number" || typeof item.coordinates.lng !== "number") {
        issues.push(`Invalid coordinates on "${item.title}"`);
    }
}

console.log("=== INDIA PILGRIMAGE CATALOG VALIDATION ===");
console.log("Total unique destinations:", CATALOG.length);
console.log("States / UTs:", getStateCounts().length);
console.log("Categories:", getCategoryCounts().length);
console.log("By religion:", getReligionCounts());
console.log("Issues found:", issues.length);
if (issues.length > 0) {
    issues.slice(0, 20).forEach(i => console.error(" -", i));
    process.exit(1);
}
console.log("STATUS: ALL RECORDS VALID");
