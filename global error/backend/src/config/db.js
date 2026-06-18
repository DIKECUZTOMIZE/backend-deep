import mongoose from "mongoose";
import logger from "./logger.js";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    logger.info("connectDB");
  } catch (error) {
    logger.error("mongoose error", error);
  }
};

export default connectDB;
