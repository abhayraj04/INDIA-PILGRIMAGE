// models/itinerary.js
// Optional standalone collection for shared or public pilgrimage plans.
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const itinerarySchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 140
        },
        religion: {
            type: String,
            trim: true,
            default: "Multi-Faith"
        },
        stops: {
            type: [String],
            default: []
        },
        days: {
            type: Number,
            min: 1,
            max: 30,
            default: 3
        },
        travelers: {
            type: Number,
            min: 1,
            max: 50,
            default: 2
        },
        estimatedBudget: {
            type: Number,
            min: 0,
            default: 0
        },
        summary: {
            type: String,
            maxlength: 8000,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Itinerary", itinerarySchema);
