import { 
    createTransaction, 
    userTransactions,
    transactionsByInvestment 
} from "../services/transactionService.js";

import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const transaction = asyncHandler(async (req, res) => {
    const user = req.user;

    if (!user || user.isActive === false) {
        throw new AppError("Authentication is required", 401);
    }

    const {
        investmentId,
        date,
        type,
        quantity,
        price
    } = req.body;

    const createdTransaction = await createTransaction({
        userId: user._id,
        investmentId,
        date,
        type,
        quantity,
        price
    });

    res.status(201).json({
        success: true,
        message: "Transaction created successfully",
        transaction: createdTransaction
    });
});

export const userTransactionsController = asyncHandler(async (req, res) => {
    const userId = req.user?._id;

    if(!userId) {
        throw new AppError("Authentication is required", 401);
    }

    const transactions = await userTransactions(userId);

    res.status(200).json({
        success: true,
        message: "Transaction retrieved successfully",
        count: transactions.length,
        transactions
    })
});

export const transactionsByInvestmentController = asyncHandler(async (req, res) => {
    const userId = req.user?._id;
    const { id: investmentId } = req.params;

    if(!userId) {
        throw new AppError("Authentication is required", 401);
    }

    if (!investmentId) {
        throw new AppError("Investment Id is missing", 400);
    }

    const transactions = await transactionsByInvestment(userId, investmentId);

    res.status(200).json({
        success: true,
        message: "Transaction retrieved successfully",
        count: transactions.length,
        transactions
    });

});