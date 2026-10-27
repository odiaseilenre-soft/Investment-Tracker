
import Investment from "../models/Investment.js";
import AppError from "../utils/AppError.js";

export const createInvestment = async (data) => {
    const {
        name,
        symbol,
        currency,
        market,
        quantity,
        currentPrice,
        costBasis,
        userId,
        investmentType
    } = data;

    // 1. Validate authentication
    if (!userId) {
        throw new AppError("Authentication is required", 401);
    }

    // 2. Validate text fields
    if (typeof name !== "string" || !name.trim()) {
        throw new AppError("Name is required", 400);
    }

    if (typeof symbol !== "string" || !symbol.trim()) {
        throw new AppError("Symbol is required", 400);
    }

    if (typeof currency !== "string" || !currency.trim()) {
        throw new AppError("Currency is required", 400);
    }

    if (typeof market !== "string" || !market.trim()) {
        throw new AppError("Market type is required", 400);
    }

    // 3. Validate investment type
    if (!["Stock", "ETF", "Mutual Fund"].includes(investmentType)) {
        throw new AppError("Invalid investment type", 400);
    }

    // 4. Validate quantity
    if (
        quantity === undefined ||
        quantity === null ||
        quantity === "" ||
        !Number.isFinite(Number(quantity)) ||
        Number(quantity) < 0
    ) {
        throw new AppError(
            "Quantity must be a valid number greater than or equal to zero",
            400
        );
    }

    const numericQuantity = Number(quantity);

    // 5. Validate current market price
    if (
        currentPrice === undefined ||
        currentPrice === null ||
        currentPrice === "" ||
        !Number.isFinite(Number(currentPrice)) ||
        Number(currentPrice) < 0
    ) {
        throw new AppError(
            "Current price must be a valid number greater than or equal to zero",
            400
        );
    }

    const numericCurrentPrice = Number(currentPrice);

    // 6. Validate cost basis
    if (
        costBasis === undefined ||
        costBasis === null ||
        costBasis === "" ||
        !Number.isFinite(Number(costBasis)) ||
        Number(costBasis) < 0
    ) {
        throw new AppError(
            "Cost basis must be a valid number greater than or equal to zero",
            400
        );
    }

    const numericCostBasis = Number(costBasis);

    // 7. Ensure quantity and cost basis are consistent
    if (numericQuantity > 0 && numericCostBasis <= 0) {
        throw new AppError(
            "Cost basis must be greater than zero when quantity is greater than zero",
            400
        );
    }

    if (numericQuantity === 0 && numericCostBasis !== 0) {
        throw new AppError(
            "Cost basis must be zero when quantity is zero",
            400
        );
    }

    // 8. Create the investment
    const investment = await Investment.create({
        name: name.trim(),
        symbol: symbol.trim().toUpperCase(),
        currency: currency.trim().toUpperCase(),
        market: market.trim(),
        quantity: numericQuantity,
        currentPrice: numericCurrentPrice,
        costBasis: numericCostBasis,
        user: userId,
        investmentType
    });

    return investment;
};
