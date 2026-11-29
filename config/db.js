import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/perpustakaanku";
  try {
    await mongoose.connect(uri);
    console.log(`MongoDB terhubung: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (error) {
    console.error("Gagal terhubung ke MongoDB:", error.message);
    process.exit(1);
  }
};

export default connectDB;
