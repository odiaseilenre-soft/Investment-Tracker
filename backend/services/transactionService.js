
import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";
import Investment from "../models/Investment.js";
import AppError from "../utils/AppError.js";

export const createTransaction = async (data) => {
    const {
        userId,
        investmentId,
        date,
        type,
        quantity,
        price
    } = data;

    // 1. Validate authentication
    if (!userId) {
        throw new AppError("Authentication missing", 401);
    }

    // 2. Validate investment ID
    if (!investmentId) {
        throw new AppError("Investment ID is required", 400);
    }

    // 3. Validate transaction type
    if (!["BUY", "SELL"].includes(type)) {
        throw new AppError(
            "Transaction type must be BUY or SELL",
            400
        );
    }

    // 4. Convert and validate numeric inputs
    const numericQuantity = Number(quantity);
    const numericPrice = Number(price);

    if (
        quantity === undefined ||
        quantity === null ||
        quantity === "" ||
        !Number.isFinite(numericQuantity) ||
        numericQuantity <= 0
    ) {
        throw new AppError(
            "Quantity must be a valid number greater than zero",
            400
        );
    }

    if (
        price === undefined ||
        price === null ||
        price === "" ||
        !Number.isFinite(numericPrice) ||
        numericPrice <= 0
    ) {
        throw new AppError(
            "Price must be a valid number greater than zero",
            400
        );
    }

    // 5. Validate transaction date
    const transactionDate = date ? new Date(date) : new Date();

    if (Number.isNaN(transactionDate.getTime())) {
        throw new AppError("Invalid transaction date", 400);
    }

    // 6. Start MongoDB session
    const session = await mongoose.startSession();

    try {
        session.startTransaction();

        // 7. Find the investment belonging to this user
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

        // 8. Validate the investment's existing cost basis
        const currentQuantity = investment.quantity;
        const currentCostBasis = investment.costBasis;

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

        // 9. Prevent selling more units than are held
        if (
            type === "SELL" &&
            numericQuantity > currentQuantity
        ) {
            throw new AppError(
                "Insufficient investment quantity",
                400
            );
        }

        // 10. Calculate transaction amount on the server
        const investedAmount = numericQuantity * numericPrice;

        // 11. Create transaction record
        const [transaction] = await Transaction.create(
            [{
                user: userId,
                investment: investmentId,
                date: transactionDate,
                type,
                quantity: numericQuantity,
                price: numericPrice,
                investedAmount
            }],
            { session }
        );

        // 12. Update quantity and cost basis
        if (type === "BUY") {
            // Add the purchased units and their purchase cost
            investment.quantity =
                currentQuantity + numericQuantity;

            investment.costBasis =
                currentCostBasis + investedAmount;

        } else {
            // Selling removes units at their weighted-average cost
            const remainingQuantity =
                currentQuantity - numericQuantity;

            if (remainingQuantity === 0) {
                // All units have been sold
                investment.quantity = 0;
                investment.costBasis = 0;

            } else {
                const averageCostPerUnit =
                    currentCostBasis / currentQuantity;

                const costBasisRemoved =
                    averageCostPerUnit * numericQuantity;

                investment.quantity = remainingQuantity;

                investment.costBasis = Math.max(
                    0,
                    currentCostBasis - costBasisRemoved
                );
            }
        }

        // 13. Save the updated investment
        await investment.save({ session });

        // 14. Commit both database changes
        await session.commitTransaction();

        return transaction;

    } catch (error) {
        // Roll back if the transaction is still active
        if (session.inTransaction()) {
            await session.abortTransaction();
        }

        throw error;

    } finally {
        // Release the database session
        await session.endSession();
    }
};
