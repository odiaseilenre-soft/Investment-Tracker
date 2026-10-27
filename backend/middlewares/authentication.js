import { verifyAccessToken } from "../services/tokenService.js";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";

const auth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new AppError("Authentication token is required", 401);
        }

        const token = authHeader.split(" ")[1];

        // Verify token
        const payload = verifyAccessToken(token);

        if (!payload || !payload.userId) {
            throw new AppError("Invalid authentication token", 401);
        }

        // Find user
        const user = await User.findById(payload.userId).select(
            "-password -emailVerificationTokenHash -emailVerificationExpiresAt"
        );

        if (!user || user.isActive === false) {
            throw new AppError("Authentication failed", 401);
        }

        if (!user.emailVerified) {
            throw new AppError("Email is not verified", 403);
        }

        // Attach user to request
        req.user = user;

        next();
    } catch (error) {
        next(error);
    }
};

export default auth;
