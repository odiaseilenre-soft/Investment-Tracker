import dotenv from "dotenv";
import mongoose from "mongoose";
import { getPortfolio } from "../services/portfolioService.js";

dotenv.config();

const userId = "6adb712fcb8b89d58d9c912a";

try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const portfolio = await getPortfolio(userId);

    console.dir(portfolio, { depth: null });

} catch (error) {
    console.error(error);

} finally {
    await mongoose.disconnect();
}