const mongoose = require("mongoose");

const mongoUri = "mongodb://localhost:27017/communication-cps";

const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
