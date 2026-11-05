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
        enum: ["Stock", "ETF"],
        required: true
    },
    priceUpdatedAt: {
        type: Date,
        default: null
    },

    priceSource: {
        type: String,
        default: null
    },

    priceIsDelayed: {
        type: Boolean,
        default: null
    },
    realizedProfitLoss: {
    type: Number,
    default: 0
}
}, {
    timestamps: true
});

investmentSchema.set("toJSON", {
    transform(doc, ret) {
        delete ret.__v;
        return ret;
    }
});

export default mongoose.model("Investment", investmentSchema);