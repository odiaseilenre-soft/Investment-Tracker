
import mongoose from "mongoose";
import Investment from "../models/Investment.js";
import AppError from "../utils/AppError.js";

import {
    getNgxEtfQuote,
    getNgxStockQuote,
    getUsQuote
} from "./marketDataService.js";


// Select the appropriate market-data function.
const getQuoteForInvestment = async (investment) => {

    const {
        symbol,
        market,
        investmentType
    } = investment;

    if (market === "NGX" && investmentType === "Stock") {
        return getNgxStockQuote(symbol);
    }

    if (market === "NGX" && investmentType === "ETF") {
        return getNgxEtfQuote(symbol);
    }

    if (market === "US") {
        return getUsQuote(symbol);
    }

    throw new Error(
        `Unsupported market or investment type: ${market} ${investmentType}`
    );
};


export const updateInvestmentPrices = async (userId) => {

    // 1. Validate user ID.
    if (!userId) {
        throw new AppError(
            "Authentication is required",
            401
        );
    }

    if (!mongoose.isValidObjectId(userId)) {
        throw new AppError(
            "Invalid user ID",
            400
        );
    }

    // 2. Retrieve the user's investments.
    const investments = await Investment.find({
        user: userId
    });

    // 3. Check whether the user has investments.
    if (investments.length === 0) {
        return {
            total: 0,
            updated: 0,
            skipped: 0,
            failed: 0,
            results: []
        };
    }

    // 4. Prepare the update summary.
    const results = [];

    // 5. Process investments individually.
    for (const investment of investments) {

        try {

            // Retrieve the appropriate market quote.
            const quote = await getQuoteForInvestment(investment);

            // 6. Validate the returned price.
            if (
                !Number.isFinite(quote.price) ||
                quote.price <= 0
            ) {
                throw new Error(
                    "Invalid market price received"
                );
            }

            // 7. Validate quote timestamp.
            if (
                !(quote.quoteTime instanceof Date) ||
                Number.isNaN(quote.quoteTime.getTime())
            ) {
                throw new Error(
                    "Invalid quote timestamp received"
                );
            }

            // 8. Validate currency.
            if (quote.currency !== investment.currency) {
                throw new Error(
                    `Currency mismatch: investment uses ${investment.currency}, quote uses ${quote.currency}`
                );
            }

            // 9. Prevent an older quote from replacing a newer one.
            if (
                investment.priceUpdatedAt &&
                quote.quoteTime <= investment.priceUpdatedAt
            ) {
                results.push({
                    symbol: investment.symbol,
                    status: "SKIPPED",
                    reason: "A newer or equally recent price is already stored"
                });

                continue;
            }

            // 10. Update the investment's market price.
            const updatedInvestment =
                await Investment.findOneAndUpdate(
                    {
                        _id: investment._id,
                        user: userId
                    },
                    {
                        $set: {
                            currentPrice: quote.price,
                            priceUpdatedAt: quote.quoteTime,
                            priceSource: quote.source,
                            priceIsDelayed: quote.delayed
                        }
                    },
                    {
                        returnDocument: "after",
                        runValidators: true
                    }
                );

            // 11. Check whether the investment was updated.
            if (!updatedInvestment) {
                throw new Error(
                    "Investment could not be updated"
                );
            }

            // 12. Record successful update.
            results.push({
                symbol: investment.symbol,
                status: "UPDATED",
                price: quote.price,
                currency: quote.currency,
                quoteTime: quote.quoteTime,
                delayed: quote.delayed
            });

        } catch (error) {

            // One failed investment must not stop the others.
            results.push({
                symbol: investment.symbol,
                status: "FAILED",
                reason: error.message
            });
        }
    }

    // 13. Return the update summary.
    return {
        total: investments.length,

        updated: results.filter(
            item => item.status === "UPDATED"
        ).length,

        skipped: results.filter(
            item => item.status === "SKIPPED"
        ).length,

        failed: results.filter(
            item => item.status === "FAILED"
        ).length,

        results
    };
};
