const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const savedItinerarySchema = new Schema(
    {
        title: { type: String, required: true, trim: true, maxlength: 140 },
        destination: { type: String, trim: true, maxlength: 140, default: "" },
        religion: { type: String, trim: true, maxlength: 60, default: "Multi-Faith" },
        days: { type: Number, min: 1, max: 30, default: 3 },
        travelers: { type: Number, min: 1, max: 50, default: 2 },
        estimatedBudget: { type: Number, min: 0, default: 0 },
        notes: { type: String, trim: true, maxlength: 8000, default: "" },
        source: { type: String, enum: ["ai", "circuit", "budget", "manual"], default: "manual" }
    },
    { timestamps: true }
);

const userSchema = new Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        displayName: {
            type: String,
            trim: true,
            maxlength: 80,
            default: ""
        },
        homeCity: {
            type: String,
            trim: true,
            maxlength: 80,
            default: ""
        },
        preferredTraditions: {
            type: [String],
            default: []
        },
        savedDestinations: {
            type: [String], // listing slug or id strings (works cleanly with both DB & fallback catalog)
            default: []
        },
        favorites: {
            type: [String],
            default: []
        },
        savedItineraries: {
            type: [savedItinerarySchema],
            default: []
        }
    },
    { timestamps: true }
);

userSchema.plugin(passportLocalMongoose, {
    usernameLowerCase: true,
    errorMessages: {
        UserExistsError: "An account with that username already exists."
    }
});

module.exports = mongoose.model("User", userSchema);
