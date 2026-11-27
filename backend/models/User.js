import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },

    lastName: {
        type: String,
        required: true,
        trim: true
    },

    userName: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    emailVerified: {
        type: Boolean,
        default: false
    },

    emailVerificationTokenHash: {
        type: String,
        select: false
    },

    emailVerificationExpiresAt: {
        type: Date,
        select: false
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    currency: {
        type: String,
        enum: ["NGN", "USD"],
        default: "NGN"  
    },

    market: {
        type: String,
        enum: ["NGX", "US"],
        default: "NGX"
    },

    isActive: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

userSchema.index({
    firstName: "text",
    lastName: "text",
    userName: "text",
    email: "text"
});

userSchema.virtual("fullName").get(function() {
    return `${this.firstName} ${this.lastName}`
});

userSchema.set("toJSON", {
    virtuals: true,
    transform(doc, ret) {
        delete ret.password;
        delete ret.emailVerificationTokenHash;
        delete ret.emailVerificationExpiresAt;
        delete ret.__v;
        return ret;
    }
});

export default mongoose.model("User", userSchema);