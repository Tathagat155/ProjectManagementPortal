import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "fyp_management_system"
        });

        console.log("Connected to database:", mongoose.connection.name);

    } catch (err) {
        console.log("Database connection failed:", err.message);
        throw err;
    }
};