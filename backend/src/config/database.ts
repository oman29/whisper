import mongoose from "mongoose";
export const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI;

  try {
    if (!mongoUri) {
    console.error("MONGODB_URI environment variable is not set");
    process.exit(1);
  }
    await mongoose.connect(mongoUri as string);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};