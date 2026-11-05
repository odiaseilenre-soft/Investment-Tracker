import { 
    createInvestment, 
    getInvestments,
    getInvestmentById
} from "../services/investmentService.js";

import AppError from "../utils/AppError.js";
import asyncHandler from '../utils/asyncHandler.js';

export const invest = asyncHandler(async (req, res) => {
    const user = req.user;

    if(!user) {
        throw new AppError("Authentication is required", 401);
    }

    const {
    name,
    symbol,
    currency,
    market,
    quantity,
    costBasis,
    investmentType
    } = req.body;

    const investment = await createInvestment({
    name,
    symbol,
    currency,
    market,
    quantity,
    costBasis,
    userId: user._id,
    investmentType
    });

    res.status(201).json({
        success:true,
        message: "Investment created successfully",
        investment
    });
});

export const getUserInvestments = asyncHandler(async (req, res) => {
    const userId = req.user?._id;

    if (!userId) {
        throw new AppError("Authentication is required", 401);
    }

    const investments = await getInvestments(userId);

    res.status(200).json({
        success: true,
        message: "Investments retrieved successfully",
        count: investments.length,
        investments
    });
});

export const getInvestment = asyncHandler(async (req, res) => {
    const userId = req.user?._id;
    const { id: investmentId } = req.params;

    if (!userId) {
        throw new AppError("Authentication is required", 401);
    }

    if (!investmentId) {
        throw new AppError("Investment ID is missing", 400);
    }

    const investment = await getInvestmentById(userId, investmentId);

    res.status(200).json({
        success: true,
        message: "Investment is retrieved successfully",
        investment
    })
});