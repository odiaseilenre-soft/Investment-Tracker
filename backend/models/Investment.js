import mongoose from "mongoose";

const investmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    symbol: {
        type: String,
        required: true,
        trim: true,
        uppercase: true
    },
    currency: {
        type: String,
        required: true,
        trim: true,
        uppercase: true
    },
    market: {
        type: String,
        required: true,
        trim: true
    },
    quantity: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    currentPrice: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    costBasis: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    investmentType: {
        type: String,
        enum: ["Stock", "ETF", "Mutual Fund"],
        required: true
    }
}, {
    timestamps: true
});

export default mongoose.model("Investment", investmentSchema);