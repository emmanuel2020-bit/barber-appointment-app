import dotenv from "dotenv";
dotenv.config({ path: "./barber-appointment-app/server/.env" });

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const diagnoseUsers = async () => {
  try {
    await connectDB();
    console.log("Attempting to fetch all users directly from the database...");

    const users = await User.find({});

    if (users.length === 0) {
      console.log("❌ No users found in the database.");
    } else {
      console.log(`✅ Found ${users.length} user(s):`);
      users.forEach((user) => {
        console.log(
          `- Email: ${user.email}, Role: ${user.role}, Status: ${user.status}`
        );
      });
    }

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error during diagnosis:", error);
    process.exit(1);
  }
};

diagnoseUsers();
