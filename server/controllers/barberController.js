import Barber from "../models/Barber.js";
import connectDB from "../config/db.js";

// @desc    Get all barbers
// @route   GET /api/barbers
// @access  Public
export const getBarbers = async (req, res) => {
  try {
    await connectDB();
    const barbers = await Barber.find({ active: true }).select(
      "firstName lastName specialty experience rating"
    );
    res.status(200).json({
      success: true,
      count: barbers.length,
      barbers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching barbers",
      error: error.message,
    });
  }
};

// @desc    Get single barber
// @route   GET /api/barbers/:id
// @access  Public
export const getBarber = async (req, res) => {
  try {
    await connectDB();
    const barber = await Barber.findById(req.params.id);

    if (!barber) {
      return res.status(404).json({
        success: false,
        message: "Barber not found",
      });
    }

    res.status(200).json({
      success: true,
      barber,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching barber",
      error: error.message,
    });
  }
};

// @desc    Create barber
// @route   POST /api/barbers
// @access  Private/Admin
export const createBarber = async (req, res) => {
  try {
    await connectDB();
    const barber = await Barber.create(req.body);

    res.status(201).json({
      success: true,
      barber,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating barber",
      error: error.message,
    });
  }
};

// @desc    Update barber
// @route   PUT /api/barbers/:id
// @access  Private/Admin
export const updateBarber = async (req, res) => {
  try {
    await connectDB();
    const barber = await Barber.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!barber) {
      return res.status(404).json({
        success: false,
        message: "Barber not found",
      });
    }

    res.status(200).json({
      success: true,
      barber,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating barber",
      error: error.message,
    });
  }
};

// @desc    Delete barber
// @route   DELETE /api/barbers/:id
// @access  Private/Admin
export const deleteBarber = async (req, res) => {
  try {
    await connectDB();
    const barber = await Barber.findById(req.params.id);

    if (!barber) {
      return res.status(404).json({
        success: false,
        message: "Barber not found",
      });
    }

    // Soft delete
    barber.active = false;
    await barber.save();

    res.status(200).json({
      success: true,
      message: "Barber deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting barber",
      error: error.message,
    });
  }
};

// @desc    Get current barber's profile
// @route   GET /api/barbers/profile/me
// @access  Private/Barber
export const getMyProfile = async (req, res) => {
  try {
    await connectDB();
    // req.user is attached from the 'protect' middleware
    const barberProfile = await Barber.findOne({ email: req.user.email });

    if (!barberProfile) {
      return res.status(404).json({ message: "Barber profile not found." });
    }
    res.status(200).json(barberProfile);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching barber profile",
      error: error.message,
    });
  }
};

// @desc    Update current barber's profile
// @route   PUT /api/barbers/profile/me
// @access  Private/Barber
export const updateMyProfile = async (req, res) => {
  try {
    await connectDB();
    const barberProfile = await Barber.findOneAndUpdate(
      { email: req.user.email },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!barberProfile) {
      return res.status(404).json({ message: "Barber profile not found." });
    }
    res.status(200).json(barberProfile);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating barber profile",
      error: error.message,
    });
  }
};
