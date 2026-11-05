import mongoose from "mongoose";
import connectDB from "../config/db.js";
import { updateInvestmentPrices } from "../services/priceUpdateService.js";

try {
    // 1. Connect to MongoDB.
    await connectDB();

    console.log("Database connected successfully");

    // 2. Supply the ID of the user whose investments
    // you want to update.
    const userId = "6adb712fcb8b89d58d9c912a";

    // 3. Call the price update service.
    const result = await updateInvestmentPrices(userId);

    // 4. Display the result.
    console.log(
        "Price update result:",
        JSON.stringify(result, null, 2)
    );

} catch (error) {

    console.error("Price update test failed:", error.message);

} finally {

    // 5. Close the database connection.
    await mongoose.disconnect();

    console.log("Database connection closed");
}