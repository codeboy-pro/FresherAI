import mongoose from "mongoose";
export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected db");
  } catch (err) {
    console.error("Mongodb error", err);
  }
};
