import mongoose from "mongoose";

const refreshSessionSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },

    refreshTokenHash: {
        type: String,
        required: true,
        select: false
    },

    deviceName: {
        type: Date,
        default: "Unknown device"
    },

    userAgent: {
        type: String,
        default: null
    },

    lastUsedAt: {
        type: Date,
        default: Date.now()
    },

    expiresAt: {
        type: Date,
        required: true
    },

    revoltedAt: {
        type: Date,
        default: null
    }
},{
    timestamps: true
});

refreshSessionSchema.index(
    { expiresAt: 1 },
    { expiresAfterSeconds: 0 }
);

export default mongoose.model("RefreshSession", refreshSessionSchema);