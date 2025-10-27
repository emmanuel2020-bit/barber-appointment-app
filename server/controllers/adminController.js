import connectDB from "../config/db.js";
import User from "../models/User.js";
import Barber from "../models/Barber.js";

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  await connectDB();
  res.status(200).json({ success: true, message: "Dashboard stats" });
};

// @desc    Get all appointments
// @route   GET /api/admin/appointments
// @access  Private/Admin
export const getAllAppointments = async (req, res) => {
  await connectDB();
  res.status(200).json({ success: true, message: "All appointments" });
};

// @desc    Get all customers
// @route   GET /api/admin/customers
// @access  Private/Admin
export const getAllCustomers = async (req, res) => {
  await connectDB();
  res.status(200).json({ success: true, message: "All customers" });
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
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

// @desc    Update barber status
// @route   PATCH /api/admin/barbers/:id/status
// @access  Private/Admin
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

// @desc    Delete a barber
// @route   DELETE /api/admin/barbers/:id
// @access  Private/Admin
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
