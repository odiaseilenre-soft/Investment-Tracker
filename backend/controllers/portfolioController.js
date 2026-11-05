import { getPortfolio } from "../services/portfolioService.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

export const getPortfolioController = asyncHandler(async (req, res) => {
    const userId = req.user?._id;

    if (!userId) {
        throw new AppError("Authentication is required", 401);
    }

    const portfolioData = await getPortfolio(userId);

    res.status(200).json({
        success: true,
        message: "Investment information retrieved successfully",
        ...portfolioData
    });
});