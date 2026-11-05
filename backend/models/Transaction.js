import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    investment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Investment",
        required: true
    },

    date: {
        type: Date,
        required: true,
        default: Date.now
    },

    type: {
        type: String,
        enum: ['BUY', 'SELL'],
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 0
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    investedAmount: {
        type: Number,
        required: true,
        min: 0
    }
}, {
    timestamps: true
});

transactionSchema.set('toJSON', {
    transform(doc, ret) {
        delete ret.__v;
        return ret;
    }
});

export default mongoose.model("Transaction", transactionSchema);