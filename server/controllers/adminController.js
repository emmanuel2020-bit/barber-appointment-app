import connectDB from "../config/db.js";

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
