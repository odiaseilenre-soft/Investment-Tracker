import Investment from "../models/Investment.js";
import AppError from "../utils/AppError.js";

import mongoose from "mongoose";

export const getPortfolio = async (userId) => {
    if (!userId) {
        throw new AppError("Authentication is required", 401);
    }

    if (!mongoose.isValidObjectId(userId)) {
        throw new AppError("Invalid userId", 404);
    }

    const investments = await Investment.find({ user: userId })
        .lean();

    const currencies = {};
    const investmentDetails = [];

    for (const investment of investments) {
        const {
            _id,
            name,
            symbol,
            currency,
            market,
            quantity,
            currentPrice,
            costBasis,
            investmentType
        } = investment;

        // Calculate unrealized profit/loss.
        const marketValue = quantity * currentPrice;
        const unrealizedProfitLoss = marketValue - costBasis;

        const returnPercentage = costBasis > 0
            ? (unrealizedProfitLoss / costBasis) * 100
            : 0;

        // Retrieve accumulated realized profit/loss.
        // Use zero if the field is missing from an older record.
        const realizedProfitLoss =
            investment.realizedProfitLoss ?? 0;

        // Combine realized and unrealized profit/loss.
        const totalProfitLoss =
            realizedProfitLoss + unrealizedProfitLoss;

        // Initialize currency summary if necessary.
        const currencyTotals = currencies[currency] ??= {
            totalCostBasis: 0,
            totalMarketValue: 0,
            totalRealizedProfitLoss: 0,
            totalUnrealizedProfitLoss: 0,
            totalProfitLoss: 0,
            returnPercentage: 0
        };

        // Accumulate currency totals.
        currencyTotals.totalCostBasis += costBasis;
        currencyTotals.totalMarketValue += marketValue;

        currencyTotals.totalRealizedProfitLoss +=
            realizedProfitLoss;

        currencyTotals.totalUnrealizedProfitLoss +=
            unrealizedProfitLoss;

        currencyTotals.totalProfitLoss += totalProfitLoss;

        // Store individual investment details.
        investmentDetails.push({
            id: _id,
            name,
            symbol,
            currency,
            market,
            quantity,
            currentPrice,
            costBasis,
            marketValue,

            realizedProfitLoss,
            unrealizedProfitLoss,
            totalProfitLoss,

            // Retain the old property for compatibility.
            profitLoss: unrealizedProfitLoss,

            returnPercentage,
            investmentType
        });
    }

    // Calculate final return percentage for each currency.
    for (const currencySummary of Object.values(currencies)) {
        currencySummary.returnPercentage =
            currencySummary.totalCostBasis > 0
                ? (
                    currencySummary.totalUnrealizedProfitLoss /
                    currencySummary.totalCostBasis
                ) * 100
                : 0;
    }

    // Return portfolio summary.
    return {
        totalInvestments: investments.length,
        currencies,
        investments: investmentDetails
    };
};