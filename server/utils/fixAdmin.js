import dotenv from "dotenv";
dotenv.config({ path: "./barber-appointment-app/server/.env" });

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const fixAdminPassword = async () => {
  try {
    await connectDB();

    const adminEmail = "admin@themodernbarber.com";
    const plainPassword = "password";

    const adminUser = await User.findOne({ email: adminEmail });

    if (!adminUser) {
      console.log("Admin user not found. No action taken.");
      mongoose.connection.close();
      process.exit(0);
      return;
    }

    console.log("Found admin user. Updating password...");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);

    const updatedUser = await User.findOneAndUpdate(
      { email: adminEmail },
      { $set: { password: hashedPassword } },
      { new: true }
    );

    if (updatedUser) {
      console.log(
        "✅ Admin user password has been successfully updated and hashed."
      );
    } else {
      console.error("❌ Failed to update the admin user.");
    }

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error fixing admin password:", error);
    process.exit(1);
  }
};

fixAdminPassword();
