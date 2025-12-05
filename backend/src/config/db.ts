import * as mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || ''

export const connectDb = async (): Promise<void> => {
    try {
        await mongoose.connect(MONGO_URI);
    } catch (e) {
        console.error("MongoDB connection error:", e);
        process.exit(1);
    }
};