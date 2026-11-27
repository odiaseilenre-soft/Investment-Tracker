import asyncHandler from "../utils/asyncHandler.js";
import { changePassword as changePasswordService } from "../services/authService.js";
import { updateUserProfile,
    updateUserPreferences
 } from "../services/userService.js";

export const getCurrentUser = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authenticated user retrieved successfully",
        user: req.user
    });
});

export const changeUserPassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;

    const result = await changePasswordService({
        userId: req.user._id,
        currentPassword,
        newPassword
    });

    res.status(200).json({
        success: true,
        message: result.message
    });
});

export const updateProfile = asyncHandler(async (req, res) => {

    const updatedUser = await updateUserProfile({
        userId: req.user._id,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        userName: req.body.userName
    });

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: {
            id: updatedUser._id.toString(),
            firstName: updatedUser.firstName,
            lastName: updatedUser.lastName,
            userName: updatedUser.userName,
            email: updatedUser.email,
            emailVerified: updatedUser.emailVerified,
            fullName: updatedUser.fullName
        }
    });
});

export const updatePreferences = asyncHandler(async (req, res) => {

    const updatedUser = await updateUserPreferences({
        userId: req.user._id,
        currency: req.body.currency,
        market: req.body.market
    });

    res.status(200).json({
        success: true,
        message: "Preferences updated successfully",
        preferences: {
            currency: updatedUser.currency,
            market: updatedUser.market
        }
    });
});