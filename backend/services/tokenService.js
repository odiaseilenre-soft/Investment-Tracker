import jwt from "jsonwebtoken";
import crypto from "crypto";

import env from "../config/env.js";

export const generateAccessToken = (payload) => {
    return jwt.sign(
        payload,
        env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: env.ACCESS_TOKEN_EXPIRES_IN
        }
    );
};

export const generateRefreshToken = (payload) => {
    return jwt.sign(
        payload,
        env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: env.REFRESH_TOKEN_EXPIRES_IN
        }
    );
};

export const verifyAccessToken = (token) => {
    try {
        return jwt.verify(
            token,
            env.ACCESS_TOKEN_SECRET
        );
    } catch (error) {
        return null;
    }
};

export const verifyRefreshToken = (token) => {
    try {
        return jwt.verify(
            token,
            env.REFRESH_TOKEN_SECRET
        );
    } catch (error) {
        return null;
    }
};

export const hashRefreshToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

export const generateEmailVerificationToken = () => {
    return crypto.randomBytes(32).toString('hex');
};

export const hashEmailVerificationToken = (token) => {
    return crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');
};