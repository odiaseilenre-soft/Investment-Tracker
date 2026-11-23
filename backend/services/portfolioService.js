import Investment from "../models/Investment.js";
import AppError from "../utils/AppError.js";

import mongoose from "mongoose";

import { getUsdNgnRate } from "./exchangeRateService.js";
import PortfolioSnapshot from "../models/PortfolioSnapshot.js";



const getLagosDateKey = (date = new Date()) => {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Lagos",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(date);

    const dateParts = Object.fromEntries(
        parts.map(({ type, value }) => [type, value])
    );

    return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
};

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

    let exchangeRates;

    try {
        const rateData = await getUsdNgnRate();

        exchangeRates = {
            USD_NGN: rateData.USD_NGN,
            lastUpdated: rateData.lastUpdated,
            nextUpdate: rateData.nextUpdate,
            source: rateData.source,
            available: true
        };

    } catch (error) {
        // Keep the portfolio available even when FX retrieval fails.
        exchangeRates = {
            USD_NGN: null,
            lastUpdated: null,
            nextUpdate: null,
            source: "ExchangeRate-API",
            available: false
        };
    }

    // Capture the portfolio's current state.
const capturedAt = new Date();
const dateKey = getLagosDateKey(capturedAt);

// Convert the currency summaries into an array for storage.
const snapshotCurrencies = Object.entries(currencies).map(
    ([currency, summary]) => ({
        currency,
        ...summary
    })
);

    // Create or update today's portfolio snapshot.
    await PortfolioSnapshot.findOneAndUpdate(
        {
            user: userId,
            dateKey
        },
        {
            $set: {
                capturedAt,
                currencies: snapshotCurrencies,
                exchangeRates: {
                    USD_NGN: exchangeRates.USD_NGN,
                    available: exchangeRates.available
                }
            }
        },
        {
            upsert: true,
            new: true,
            runValidators: true,
            setDefaultsOnInsert: true
        }
    );

    const performanceData = await PortfolioSnapshot.find({
        user: userId
    })
    .sort({ dateKey: 1 })
    .lean();

    // Return portfolio summary.
    return {
        totalInvestments: investments.length,
        currencies,
        investments: investmentDetails,
        exchangeRates,
        performanceData
    };
};