import {
    registerUser,
    loginUser,
    refreshUser,
    logoutSession,
    logoutAllSessions,
    verifyEmail
} from '../services/authService.js';

import asyncHandler from '../utils/asyncHandler.js';
import AppError from '../utils/AppError.js';

import { refreshTokenOption } from '../utils/cookieOptions.js';
import { verifyRefreshToken } from '../services/tokenService.js';

const { maxAge, expires, ...clearCookieOptions } = refreshTokenOption;

const getRefreshPayload = (refreshToken) => {
    return verifyRefreshToken(refreshToken);
}

const clearRefreshCookie = (res) => {
    res.clearCookie("jwt", clearCookieOptions);
}

export const register = asyncHandler(async (req, res) => {
    const { accessToken, refreshToken, user } = await registerUser(req.body);

    res.cookie("jwt", refreshToken, refreshTokenOption);

    res.status(201).json({
        success: true,
        message: 'Registered successfully',
        accessToken,
        user: {
            firstName: user.firstName,
            lastName: user.lastName,
            username: user.userName,
            email: user.email
        }
    });
});

export const login = asyncHandler(async (req, res) => {
    const { accessToken, refreshToken, user } = await loginUser(req.body);

    res.cookie('jwt', refreshToken, refreshTokenOption);

    res.status(200).json({
        success: true,
        message: 'Logged in successfully',
        accessToken,
        user: {
            firstName: user.firstName,
            lastName: user.lastName,
            username: user.userName,
            email: user.email
        }
    });
});

export const refresh = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.jwt;

    if (!refreshToken) {
        throw new AppError("Refresh token is missing", 401);
    }

    const { 
        user,
        accessToken, 
        refreshToken: newRefreshToken 
    } = await refreshUser(refreshToken);

    res.cookie('jwt', newRefreshToken, refreshTokenOption);

    res.status(200).json({
        success: true,
        message: 'Token refreshed successfully',
        accessToken,
        user
    });
});

export const logout = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.jwt;

    if (refreshToken) {
        const payload = getRefreshPayload(refreshToken);

        if (payload.userId && payload.sessionId) {
            await logoutSession(payload.userId, payload.sessionId);
        }
    }

    clearRefreshCookie(res);

    res.status(200).json({
        success: true,
        message: 'Logged out successfully'
    });
});

export const logoutAll = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.jwt;

    if (refreshToken) {
        const payload = getRefreshPayload(refreshToken);

        if (payload.userId) {
            await logoutAllSessions(payload.userId);
        }    
    }

    clearRefreshCookie(res);

    res.status(200).json({
        success: true,
        message: 'Logged out all sessions successfully'
    });
});

export const verifyEmailAddress = asyncHandler(async (req, res) => {
    const { token } = req.body;

    const result = await verifyEmail(token);

    res.status(200).json({
        success: true,
        message: result.message
    });
});