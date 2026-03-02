// ---------------------------  Connecting MongoDB  ------------------
const dotenv = require("dotenv");

const MONGO_URL = process.env.MONGO_URL;

const LOCAL_MONGO_URL = process.env.LOCAL_MONGO_URL;

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB connected ✅");
  } catch (err) {
    console.log(err);
  }
};

module.exports = connectDB;
