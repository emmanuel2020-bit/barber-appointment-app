import connectDB from "../config/db.js";
import User from "../models/User.js";
import Barber from "../models/Barber.js";

export const getDashboardStats = async (req, res) => {
  await connectDB();
  res.status(200).json({ success: true, message: "Dashboard stats" });
};

export const getAllAppointments = async (req, res) => {
  await connectDB();
  res.status(200).json({ success: true, message: "All appointments" });
};

export const getAllCustomers = async (req, res) => {
  await connectDB();
  res.status(200).json({ success: true, message: "All customers" });
};

export const getAllUsers = async (req, res) => {
  try {
    await connectDB();
    const users = await User.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching users",
      error: error.message,
    });
  }
};

export const updateBarberStatus = async (req, res) => {
  try {
    await connectDB();
    const { status } = req.body;
    const user = await User.findById(req.params.id);
    if (!user || user.role !== "barber") {
      return res.status(404).json({ message: "Barber not found" });
    }
    user.status = status;
    await user.save();
    res
      .status(200)
      .json({ message: "Barber status updated successfully", user });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating barber status",
      error: error.message,
    });
  }
};

export const deleteBarber = async (req, res) => {
  try {
    await connectDB();
    const user = await User.findById(req.params.id);

    if (!user || user.role !== "barber") {
      return res.status(404).json({ message: "Barber not found" });
    }

    await Barber.findOneAndDelete({ email: user.email });
    await user.deleteOne();

    res.status(200).json({ message: "Barber deleted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting barber",
      error: error.message,
    });
  }
};
