import asyncHandler from "../utils/asyncHandler.js";
import { changePassword as changePasswordService } from "../services/authService.js";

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