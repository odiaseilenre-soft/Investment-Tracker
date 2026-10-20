import mongoose from "mongoose";

const refreshSessionSchema = new mongoose.Schema({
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
        type: String,
        default: "Unknown device"
    },

    userAgent: {
        type: String,
        default: null
    },

    lastUsedAt: {
        type: Date,
        default: Date.now
    },

    expiresAt: {
        type: Date,
        required: true
    },

    revokedAt: {
        type: Date,
        default: null
    }
},{
    timestamps: true
});

refreshSessionSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

export default mongoose.model("RefreshSession", refreshSessionSchema);