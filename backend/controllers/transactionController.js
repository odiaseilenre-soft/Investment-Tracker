import { createTransaction } from "../services/transactionService.js";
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