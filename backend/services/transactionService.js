import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";
import Investment from "../models/Investment.js";
import AppError from "../utils/AppError.js";

import { 
    getNgxStockQuote,
    getUsQuote,
    getNgxEtfQuote
 } from "./marketDataService.js";

export const createTransaction = async (data) => {
    const {
        userId,
        investmentId,
        date,
        type,
        quantity,
        price
    } = data;

    // 1. Validate required fields.
    if (!userId) {
        throw new AppError("Authentication is required", 401);
    }

    if (!investmentId) {
        throw new AppError("Investment ID is required", 400);
    }

    if (!mongoose.isValidObjectId(investmentId)) {
        throw new AppError("Invalid investment ID", 400);
    }

    if (!["BUY", "SELL"].includes(type)) {
        throw new AppError(
            "Transaction type must be BUY or SELL",
            400
        );
    }

    // 2. Validate quantity exists.
    if (!quantity) {
        throw new AppError(
            "Quantity is required",
            400
        );
    }

    // Convert quantity to a number.
    const numericQuantity = Number(quantity);

    // Validate the converted quantity.
    if (
        !Number.isFinite(numericQuantity) ||
        numericQuantity <= 0
    ) {
        throw new AppError(
            "Quantity must be a valid number greater than zero",
            400
        );
    }

    // 3. Validate price exists.
    if (!price) {
        throw new AppError(
            "Price is required",
            400
        );
    }

    // Convert price to a number.
    const numericPrice = Number(price);

    // Validate the converted price.
    if (
        !Number.isFinite(numericPrice) ||
        numericPrice <= 0
    ) {
        throw new AppError(
            "Price must be a valid number greater than zero",
            400
        );
    }

    // 4. Validate the transaction date.
    const transactionDate = date ? new Date(date) : new Date();

    if (Number.isNaN(transactionDate.getTime())) {
        throw new AppError(
            "Invalid transaction date",
            400
        );
    }

    // 5. Calculate the transaction amount on the server.
    const investedAmount =
        numericQuantity * numericPrice;

    if (!Number.isFinite(investedAmount)) {
        throw new AppError(
            "Transaction amount is invalid",
            400
        );
    }

    // 6. Start a MongoDB session.
    const session = await mongoose.startSession();

    try {
        let createdTransaction;

        await session.withTransaction(async () => {
            // 7. Find the investment belonging to this user.
            const investment = await Investment.findOne({
                _id: investmentId,
                user: userId
            }).session(session);

            if (!investment) {
                throw new AppError(
                    "Investment not found or does not belong to user",
                    404
                );
            }

            const {
                quantity: currentQuantity,
                costBasis: currentCostBasis
            } = investment;

            // 8. Validate the existing investment data.
            if (
                !Number.isFinite(currentQuantity) ||
                currentQuantity < 0 ||
                !Number.isFinite(currentCostBasis) ||
                currentCostBasis < 0
            ) {
                throw new AppError(
                    "Investment quantity or cost basis is invalid. Please correct the investment record first.",
                    400
                );
            }

            if (
                currentQuantity === 0 &&
                currentCostBasis !== 0
            ) {
                throw new AppError(
                    "Cost basis must be zero when quantity is zero",
                    400
                );
            }

            // 9. Prevent invalid sales.
            if (
                type === "SELL" &&
                currentQuantity <= 0
            ) {
                throw new AppError(
                    "Cannot sell an investment with zero quantity",
                    400
                );
            }

            if (
                type === "SELL" &&
                numericQuantity > currentQuantity
            ) {
                throw new AppError(
                    "Insufficient investment quantity",
                    400
                );
            }

            // 10. Create the transaction record.
            const [transaction] = await Transaction.create(
                [{
                    user: userId,
                    investment: investment._id,
                    date: transactionDate,
                    type,
                    quantity: numericQuantity,
                    price: numericPrice,
                    investedAmount
                }],
                { session }
            )
            
            // 11. Update quantity, cost basis and realized profit/loss.
            if (type === "BUY") {
                investment.quantity =
                    currentQuantity + numericQuantity;

                investment.costBasis =
                    currentCostBasis + investedAmount;

            } else {
                // Calculate the average cost of each unit before the sale.
                const averageCostPerUnit =
                    currentCostBasis / currentQuantity;

                // Calculate the original cost of the units being sold.
                const costBasisRemoved =
                    averageCostPerUnit * numericQuantity;

                // Calculate profit or loss from this sale.
                const realizedProfitLossForSale =
                    investedAmount - costBasisRemoved;

                // Add this sale's result to the accumulated realized P/L.
                investment.realizedProfitLoss =
                    (investment.realizedProfitLoss ?? 0) +
                    realizedProfitLossForSale;

                // Calculate the remaining quantity.
                const remainingQuantity =
                    currentQuantity - numericQuantity;

                investment.quantity = remainingQuantity;

                // If everything has been sold, no cost basis remains.
                investment.costBasis = remainingQuantity === 0
                    ? 0
                    : Math.max(0, currentCostBasis - costBasisRemoved);
            }

            // 12. Save the investment in the same transaction.
            await investment.save({ session });

            createdTransaction = transaction;
        });

        return createdTransaction;

    } finally {
        // withTransaction handles commit and abort.
        await session.endSession();
    }
};

export const userTransactions = async (userId) => {
    if (!userId) {
        throw new AppError("Authentication is required", 401);
    }

    const transactions = await Transaction.find({ user: userId })
    .populate("investment", "name symbol currency")
    .sort({ date: -1, createdAt: -1 });
    
    return transactions;
}

export const transactionsByInvestment = async (userId, investmentId) => {
    if (!userId) {
        throw new AppError("Authentication is required", 401);
    }

    if (!investmentId) {
        throw new AppError("Investment ID is missing", 400);
    }

    if (!mongoose.isValidObjectId(investmentId)) {
        throw new AppError("Invalid investment ID", 400);
    }

    const transactions = await Transaction.find({
        user: userId,
        investment: investmentId
    })
    .select("-__v")
    .populate("investment", "name symbol currency")
    .sort({ date: -1, createdAt: -1 })
    .lean();

    return transactions
}