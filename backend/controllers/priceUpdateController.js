import { updateInvestmentPrices } from "../services/priceUpdateService.js";
import asyncHandler from '../utils/asyncHandler.js';

export const updatePrice = asyncHandler(async (req, res) => {
    const userId = req.user._id;

    const result = await updateInvestmentPrices(userId);

    let message = "Price update completed";

    if (result.failed === 0 && result.skipped === 0) {
        message = "All investment prices updated successfully";
    } else if (result.updated === 0 && result.failed > 0) {
        message = "No investment prices could be updated";
    } else {
        message = "Price update completed with some investments skipped or failed";
    }

    res.status(200).json({
        success: result.failed === 0,
        message,
        result
    });
});