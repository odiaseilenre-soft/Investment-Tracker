import mongoose from "mongoose";
import bcrypt from "bcrypt";

import User from "../models/User.js";
import RefreshSession from "../models/RefreshSession.js";
import env from "../config/env.js";

import { generateAccessToken, 
    generateRefreshToken, 
    verifyRefreshToken, 
    hashRefreshToken,
    generateEmailVerificationToken,
    hashEmailVerificationToken 
} from "./tokenService.js";

import { sendVerificationEmail } from "./emailService.js";

import AppError from "../utils/AppError.js";

export const createSession = async (user, { deviceName = "unknown device", userAgent = null } = {} ) => {
    const sessionId = new mongoose.Types.ObjectId();

    const payload = {
        userId: user._id.toString(),
        userName: user.userName,
        sessionId: sessionId.toString()
    }

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const expiresAt = new Date(
        Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
    );

    await RefreshSession.create({
        _id: sessionId,
        userId: user._id,
        refreshTokenHash: hashRefreshToken(refreshToken),
        deviceName,
        userAgent,
        expiresAt
    })

    return { accessToken, refreshToken };
}

export const registerUser = async (userData) => {
    const {
        firstName,
        lastName,
        userName,
        email,
        password
    } = userData;

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUserName = userName.trim();

    const userNameExists = await User.exists({
        userName: normalizedUserName
    });

    if (userNameExists) {
        throw new AppError("Username is taken", 409);
    }

    const emailExists = await User.exists({
        email: normalizedEmail
    });

    if (emailExists) {
        throw new AppError("Email already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const verificationToken = generateEmailVerificationToken();

    const verificationTokenHash = hashEmailVerificationToken(verificationToken);

    const verificationExpiresAt = new Date(
        Date.now() + 15 * 60 * 1000
    );

    const user = await User.create({
        firstName,
        lastName,
        userName: normalizedUserName,
        email: normalizedEmail,
        password: hashedPassword,
        emailVerificationTokenHash: verificationTokenHash,
        emailVerificationExpiresAt: verificationExpiresAt
    });

    const verificationUrl =
        `${env.CLIENT_URL}/verify-email?token=${verificationToken}`;

    await sendVerificationEmail(
        user.email,
        verificationUrl
    );

    return {
        user
    };
};

export const loginUser = async ({ identifier, password }) => {

    if (!identifier || !identifier.trim()) {
        throw new AppError("Invalid credentials", 400);
    }

    if (!password) {
        throw new AppError("Invalid Credentials", 401);
    }

    const value = identifier.trim();

    const user = await User.findOne({
        $or: [
            { email: value.toLowerCase() },
            { userName: value }
        ]
    }).select("+password");

    if (!user || user.isActive === false) {
        throw new AppError("Invalid credentials", 401);
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
        throw new AppError("Invalid Password or email", 401);
    }

    if (!user.emailVerified) {
        throw new AppError("Email verification is required", 403);
    }

    const tokens = await createSession(user);

    return {
        ...tokens,
        user
    };
}

export const changePassword = async ({
    userId,
    currentPassword,
    newPassword
}) => {

    if (!userId || !currentPassword || !newPassword) {
        throw new AppError(
            "Current password and new password are required",
            400
        );
    }

    if (currentPassword === newPassword) {
        throw new AppError(
            "New password must be different from current password",
            400
        );
    }

    // Retrieve the user, including the password hash.
    const user = await User.findById(userId).select("+password");

    if (!user || user.isActive === false) {
        throw new AppError("User not found", 404);
    }

    // Verify the current password.
    const passwordMatch = await bcrypt.compare(
        currentPassword,
        user.password
    );

    if (!passwordMatch) {
        throw new AppError("Current password is incorrect", 401);
    }

    // Hash the new password.
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Update the user's password.
    user.password = hashedPassword;

    await user.save();

    // Revoke all existing refresh sessions.
    await logoutAllSessions(user._id);

    return {
        message: "Password changed successfully. Please log in again."
    };
};

export const refreshUser = async (refreshToken) => {
   if  (!refreshToken) {
    throw new AppError("missing refreshToken", 401);
   }

   const decoded = verifyRefreshToken(refreshToken);
   if (!decoded) {
    throw new AppError("authentication required", 401);
   }

   const { userId, sessionId } = decoded;
   const user = await User.findById(userId);

   if (!user || user.isActive === false) {
    throw new AppError("Authentication is required", 401);
   }

    const oldHash = hashRefreshToken(refreshToken);
    const now = new Date();


   const session = await RefreshSession.findOne({
    _id: sessionId,
    userId,
    refreshTokenHash: oldHash,
    revokedAt: null,
    expiresAt: { $gt: now }
   });

   if(!session) {
    throw new AppError("Invalid refreshToken", 401);
   }

    const payload = {
        userId: user._id.toString(),
        userName: user.userName,
        sessionId: session._id.toString()
    };

   const accessToken = generateAccessToken(payload);
   const newRefreshToken = generateRefreshToken(payload);
   const newHash = hashRefreshToken(newRefreshToken);

   const updateSession = await RefreshSession.findOneAndUpdate({
    _id: session._id,
    userId,
    refreshTokenHash: oldHash,
    revokedAt: null,
    expiresAt: { $gt: now }
   }, {
    $set: {
        refreshTokenHash: newHash,
        lastUsedAt: now
    }
   }, {
    returnDocument: 'after'
   });

   if (!updateSession) {
    throw new AppError("RefreshToken has been used already", 409)
   }

   return { 
    user,
    accessToken, 
    refreshToken: newRefreshToken };
}

export const logoutSession = async (userId, sessionId) => {
  if (!userId || !sessionId) {
    throw new AppError("User ID and session ID are required", 400);
  }

  const session = await RefreshSession.findOneAndUpdate(
    {
      _id: sessionId,
      userId,
      revokedAt: null,
    },
    {
      $set: {
        revokedAt: new Date(),
      },
    },
    {
      returnDocument: 'after',
    }
  );

  if (!session) {
    throw new AppError(
      "Session not found or already revoked",
      404
    );
  }

  return {
    message: "Device logged out successfully",
  };
};

export const logoutAllSessions = async (userId) => {
    if (!userId) {
        throw new AppError("Invalid userId", 400);
    }

    const session = await RefreshSession.updateMany({
        userId,
        revokedAt: null
    },{
        $set: { revokedAt: new Date() }
    });

    return {
        message: "All sessions logged out successfully",
        revokedCount: session.modifiedCount
    };
}

export const verifyEmail = async (token) => {
    if (!token) {
        throw new AppError(
            "Verification token is required",
            400
        );
    }

    const tokenHash = hashEmailVerificationToken(token);

    const user = await User.findOne({
        emailVerificationTokenHash: tokenHash
    }).select(
        "+emailVerificationTokenHash +emailVerificationExpiresAt"
    );

    if (!user) {
        throw new AppError(
            "Invalid verification token",
            400
        );
    }

    if (user.emailVerified) {
        throw new AppError(
            "Email is already verified",
            400
        );
    }

    if (!user.emailVerificationExpiresAt) {
        throw new AppError(
            "Verification token is invalid",
            400
        );
    }

    if (user.emailVerificationExpiresAt < new Date()) {
        throw new AppError(
            "Verification token has expired",
            400
        );
    }

    user.emailVerified = true;
    user.emailVerificationTokenHash = undefined;
    user.emailVerificationExpiresAt = undefined;

    await user.save();

    return {
        message: "Email verified successfully"
    };
};