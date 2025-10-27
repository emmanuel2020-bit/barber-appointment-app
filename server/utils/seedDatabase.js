import mongoose from "mongoose";
import dotenv from "dotenv";
import Service from "../models/Service.js";
import Barber from "../models/Barber.js";
import User from "../models/User.js";
import Customer from "../models/Customer.js";
import Appointment from "../models/Appointment.js";
import Payment from "../models/Payment.js";
import connectDB from "../config/db.js";

// Load env vars
dotenv.config();

// Connect to database
mongoose.connect(
  process.env.MONGODB_URI || "mongodb://localhost:27017/modern-barber"
);

// Sample data
const services = [
  {
    name: "Classic Haircut",
    description:
      "Traditional men's haircut with scissor and clipper work. Includes wash, cut, and style.",
    duration: 45,
    price: 35,
    popular: true,
    category: "haircut",
  },
  {
    name: "Beard Trim & Shape",
    description:
      "Professional beard trimming and shaping to enhance your facial features.",
    duration: 30,
    price: 25,
    category: "beard",
  },
  {
    name: "Traditional Hot Shave",
    description:
      "Classic straight razor shave with hot towel treatment and aftershave balm.",
    duration: 60,
    price: 45,
    category: "shave",
  },
  {
    name: "Hair & Beard Combo",
    description: "Complete grooming package including haircut and beard trim.",
    duration: 75,
    price: 55,
    popular: true,
    category: "combo",
  },
  {
    name: "Buzz Cut",
    description:
      "Quick and clean all-over clipper cut. Perfect for low maintenance style.",
    duration: 20,
    price: 20,
    category: "haircut",
  },
];

const barbers = [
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

const admin = {
  firstName: "Admin",
  lastName: "User",
  email: "admin@themodernbarber.com",
  phone: "555-123-4567",
  password: "password",
  role: "admin",
};

// Seed function
const seedDatabase = async () => {
  try {
    await connectDB();
    // Clear existing data
    await Service.deleteMany();
    await Barber.deleteMany();
    await User.deleteMany();
    await Customer.deleteMany();
    await Appointment.deleteMany();
    await Payment.deleteMany();

    console.log("Cleared existing data");

    // Insert services
    const createdServices = await Service.insertMany(services);
    console.log("Services seeded");

    // Insert barbers
    const createdBarbers = await Barber.insertMany(barbers);
    console.log("Barbers seeded");

    // Create user accounts for barbers
    for (const barber of createdBarbers) {
      await User.create({
        username: `${barber.firstName.toLowerCase()}${barber.lastName.toLowerCase()}`,
        email: barber.email,
        password: "password", // Default password for barbers
        role: "barber",
        firstName: barber.firstName,
        lastName: barber.lastName,
      });
    }
    console.log("Barber user accounts created");

    // Create admin user
    const adminUser = await User.create(admin);
    console.log("Admin user created");

    // Create a customer profile for the admin user
    const adminCustomer = await Customer.create({
      user: adminUser._id,
      notes: "This is the admin's customer profile.",
    });
    console.log("Admin customer profile created");

    // Create a sample appointment
    const sampleAppointment = {
      confirmationNumber: "MB-SAMPLE-123",
      customer: adminUser._id,
      service: createdServices[0]._id, // Classic Haircut
      barber: createdBarbers[0]._id, // Mike Rodriguez
      date: new Date(),
      time: "10:00 AM",
      price: createdServices[0].price,
      status: "Booked",
    };

    const createdAppointment = await Appointment.create(sampleAppointment);
    console.log("Sample appointment created");

    // Create a sample payment for the appointment
    const samplePayment = {
      appointment: createdAppointment._id,
      amount: createdAppointment.price,
      paymentMethod: "Online",
    };

    await Payment.create(samplePayment);
    console.log("Sample payment created");

    console.log("🎉 Database seeded successfully!");
    console.log("\nAdmin Login:");
    console.log("   Email: admin@themodernbarber.com");
    console.log("   Password: password");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();
