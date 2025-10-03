import mongoose from "mongoose";
import { config } from "./config.js";

const connectDb = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("Connect to database successfully");
    });

    mongoose.connection.on("error", (err) => {
      console.log("Error in connecting to database", err);
    });

    await mongoose.connect(config.databaseUrl);
  } catch (error) {
    console.error("Failed to connect mongodb", error);
    process.exit(1);
  }
};

export default connectDb;
