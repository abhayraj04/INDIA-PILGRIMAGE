const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop";

const listingSchema = new Schema(
    {
        slug: {
            type: String,
            trim: true,
            lowercase: true,
            index: true
        },
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 160
        },
        religion: {
            type: String,
            required: true,
            default: "Hinduism",
            enum: [
                "Hinduism",
                "Islam",
                "Sikhism",
                "Christianity",
                "Buddhism",
                "Jainism",
                "Zoroastrianism (Parsi)",
                "Judaism",
                "Bahá'í Faith",
                "Interfaith & Universal",
                "Other Traditions"
            ],
            index: true
        },
        subTradition: {
            type: String,
            trim: true,
            default: ""
        },
        // Keep legacy field for backward compatibility with older records/queries
        faith: {
            type: String,
            default: "Hinduism"
        },
        category: {
            type: String,
            trim: true,
            default: "Temple / Dham",
            index: true
        },
        state: {
            type: String,
            trim: true,
            default: "India",
            index: true
        },
        city: {
            type: String,
            trim: true,
            default: ""
        },
        region: {
            type: String,
            trim: true,
            default: "India"
        },
        description: {
            type: String,
            default: ""
        },
        history: {
            type: String,
            default: ""
        },
        significance: {
            type: String,
            default: ""
        },
        visitorGuidance: {
            type: String,
            default: ""
        },
        bestTimeToVisit: {
            type: String,
            default: "October to March"
        },
        image: {
            type: String,
            default: DEFAULT_IMAGE,
            set: (v) => (!v || v === "" ? DEFAULT_IMAGE : v)
        },
        gallery: {
            type: [String],
            default: []
        },
        location: {
            type: String,
            default: ""
        },
        wikipedia: {
            type: String,
            default: ""
        },
        coordinates: {
            lat: { type: Number, default: null },
            lng: { type: Number, default: null }
        },
        visitingTime: {
            type: String,
            default: "Check official shrine timings before visiting"
        },
        railwayStation: {
            type: String,
            default: ""
        },
        busStand: {
            type: String,
            default: ""
        },
        airport: {
            type: String,
            default: ""
        },
        nearbyAttractions: {
            type: String,
            default: ""
        },
        distance: {
            type: Number,
            default: 500,
            min: 0
        },
        featured: {
            type: Boolean,
            default: false,
            index: true
        },
        circuits: {
            type: [String],
            default: []
        }
    },
    { timestamps: true }
);

listingSchema.index({ title: "text", description: "text", state: "text", city: "text", nearbyAttractions: "text" });

module.exports = mongoose.model("Listing", listingSchema);
