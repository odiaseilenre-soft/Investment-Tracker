import mongoose from "mongoose";
import env from './env.js';

//import dns from "node:dns";

//dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(env.MONGO_URI);

        console.log(`MongoDB is connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        throw error;
    }
}

export default connectDB;