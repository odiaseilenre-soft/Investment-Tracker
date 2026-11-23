import mongoose from "mongoose";

const currencySummarySchema = new mongoose.Schema(
    {
        currency: {
            type: String,
            required: true
        },
        totalCostBasis: {
            type: Number,
            default: 0
        },
        totalMarketValue: {
            type: Number,
            default: 0
        },
        totalRealizedProfitLoss: {
            type: Number,
            default: 0
        },
        totalUnrealizedProfitLoss: {
            type: Number,
            default: 0
        },
        totalProfitLoss: {
            type: Number,
            default: 0
        }
    },
    { _id: false }
);

const portfolioSnapshotSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        dateKey: {
            type: String,
            required: true
        },
        capturedAt: {
            type: Date,
            required: true
        },
        currencies: {
            type: [currencySummarySchema],
            default: []
        },
        exchangeRates: {
            USD_NGN: {
                type: Number,
                default: null
            },
            available: {
                type: Boolean,
                default: false
            }
        }
    },
    { timestamps: true }
);

// One snapshot per user per Lagos calendar day.
portfolioSnapshotSchema.index(
    { user: 1, dateKey: 1 },
    { unique: true }
);

const PortfolioSnapshot = mongoose.model(
    "PortfolioSnapshot",
    portfolioSnapshotSchema
);

export default PortfolioSnapshot;
