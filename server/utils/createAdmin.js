import dotenv from "dotenv";
dotenv.config({ path: "./barber-appointment-app/server/.env" });

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const createAdminUser = async () => {
  try {
    await connectDB();

    const adminEmail = "admin@themodernbarber.com";
    const adminExists = await User.findOne({ email: adminEmail });

    if (adminExists) {
      console.log("✅ Admin user already exists. No action taken.");
      mongoose.connection.close();
      process.exit(0);
      return;
    }

    console.log("Admin user not found. Creating a new one...");

    const adminData = {
      username: "admin",
      email: adminEmail,
      password: "password",
      role: "admin",
      firstName: "Admin",
      lastName: "User",
    };

    const newUser = await User.create(adminData);

    if (newUser) {
      console.log("✅ Admin user created successfully.");
    } else {
      console.error("❌ Failed to create admin user.");
    }

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin user:", error);
    process.exit(1);
  }
};

createAdminUser();
