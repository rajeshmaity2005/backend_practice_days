import mongoose from "mongoose";

const connectDatabase = async () => {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set. Add it to your environment.");
  }

  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
};

export default connectDatabase;
