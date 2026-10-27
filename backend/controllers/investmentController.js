import { createInvestment } from "../services/investmentService.js";
import AppError from "../utils/AppError.js";

export const invest = async (req, res) => {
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
    currentPrice,
    costBasis,
    investmentType
} = req.body;

    const investment = await createInvestment({
    name,
    symbol,
    currency,
    market,
    quantity,
    currentPrice,
    costBasis,
    userId: user._id,
    investmentType
});

    res.status(201).json({
        success:true,
        message: "Investment created successfully",
        investment
    });
}