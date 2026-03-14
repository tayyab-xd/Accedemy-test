import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

console.log("🔍 Checking MONGODB_URI...");

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI is NOT defined in environment variables");
  throw new Error("Please define the MONGODB_URI environment variable in .env.local");
}

console.log("✅ MONGODB_URI found");

let cached = global.mongoose;

if (!cached) {
  console.log("🆕 Creating new mongoose cache");
  cached = global.mongoose = { conn: null, promise: null };
} else {
  console.log("♻️ Using existing mongoose cache");
}

async function dbConnect() {
  console.log("🚀 dbConnect called");

  if (cached.conn) {
    console.log("✅ Using cached MongoDB connection");
    return cached.conn;
  }

  if (!cached.promise) {
    console.log("📡 Creating new MongoDB connection...");

    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongoose) => {
        console.log("🎉 MongoDB connected successfully");
        return mongoose;
      })
      .catch((error) => {
        console.error("❌ MongoDB connection error:", error);
        throw error;
      });
  } else {
    console.log("⏳ Waiting for existing connection promise...");
  }

  try {
    cached.conn = await cached.promise;
    console.log("✅ MongoDB connection stored in cache");
  } catch (e) {
    console.error("🔥 MongoDB connection failed:", e);
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;