import dotenv from "dotenv";
dotenv.config({ path: "./barber-appointment-app/server/.env" });

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Barber from "../models/Barber.js";

const barbersData = [
  {
    firstName: "Mike",
    lastName: "Rodriguez",
    email: "mike.r@themodernbarber.com",
    phone: "555-0101",
    specialty: "Classic Cuts & Fades",
    experience: 10,
    rating: 4.9,
  },
  {
    firstName: "James",
    lastName: "Thompson",
    email: "james.t@themodernbarber.com",
    phone: "555-0102",
    specialty: "Beard Specialist",
    experience: 8,
    rating: 4.8,
  },
  {
    firstName: "Alex",
    lastName: "Chen",
    email: "alex.c@themodernbarber.com",
    phone: "555-0103",
    specialty: "Modern Styles",
    experience: 6,
    rating: 4.9,
  },
  {
    firstName: "David",
    lastName: "Wilson",
    email: "david.w@themodernbarber.com",
    phone: "555-0104",
    specialty: "Traditional Shaves",
    experience: 12,
    rating: 4.7,
  },
];

const createBarberUsers = async () => {
  try {
    await connectDB();
    console.log("Checking for existing barbers...");

    let barbersCreatedCount = 0;
    let usersCreatedCount = 0;

    for (const barberData of barbersData) {
      const barberProfileExists = await Barber.findOne({
        email: barberData.email,
      });
      if (!barberProfileExists) {
        await Barber.create(barberData);
        barbersCreatedCount++;
      }

      const userAccountExists = await User.findOne({ email: barberData.email });
      if (!userAccountExists) {
        await User.create({
          username: `${barberData.firstName.toLowerCase()}${barberData.lastName.toLowerCase()}`,
          email: barberData.email,
          password: "password",
          role: "barber",
          firstName: barberData.firstName,
          lastName: barberData.lastName,
          status: "pending",
        });
        usersCreatedCount++;
      }
    }

    console.log(
      `\n✅ Finished process. Created ${barbersCreatedCount} profile(s) and ${usersCreatedCount} user(s).`
    );

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error creating barber users:", error);
    process.exit(1);
  }
};

createBarberUsers();
