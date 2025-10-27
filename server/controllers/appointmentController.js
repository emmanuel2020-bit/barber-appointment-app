import Appointment from "../models/Appointment.js";
import Service from "../models/Service.js";
import Barber from "../models/Barber.js";
import Customer from "../models/Customer.js";
import connectDB from "../config/db.js";

// Generate confirmation number
const generateConfirmationNumber = () => {
  return "MB" + Math.random().toString(36).substr(2, 9).toUpperCase();
};

// @desc    Get all appointments for logged in user
// @route   GET /api/appointments
// @access  Private
export const getAppointments = async (req, res) => {
  try {
    await connectDB();

    let query;
    if (req.user.role === "barber") {
      const barberProfile = await Barber.findOne({ email: req.user.email });
      if (!barberProfile) {
        return res.status(200).json({
          success: true,
          count: 0,
          appointments: [],
        });
      }
      query = { barber: barberProfile._id };
    } else {
      query = { customer: req.user.id };
    }

    const appointments = await Appointment.find(query)
      .populate("service", "name")
      .populate("barber", "firstName lastName")
      .populate({
        path: "customer",
        select: "firstName lastName email",
      })
      .sort("-date");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching appointments",
      error: error.message,
    });
  }
};

// @desc    Get single appointment
// @route   GET /api/appointments/:id
// @access  Private
export const getAppointment = async (req, res) => {
  try {
    await connectDB();
    const appointment = await Appointment.findById(req.params.id)
      .populate("service", "name duration price")
      .populate("barber", "firstName lastName specialty")
      .populate("customer", "firstName lastName email phone");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    // Make sure user is appointment owner or admin
    if (
      appointment.customer._id.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(401).json({
        success: false,
        message: "Not authorized to access this appointment",
      });
    }

    res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching appointment",
      error: error.message,
    });
  }
};

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Private
export const createAppointment = async (req, res) => {
  try {
    await connectDB();
    const { serviceId, barberId, date, time, notes } = req.body;

    // Get service and barber details
    const service = await Service.findById(serviceId);
    const barber = await Barber.findById(barberId);

    if (!service || !barber) {
      return res.status(404).json({
        success: false,
        message: "Service or Barber not found",
      });
    }

    // Check if slot is available
    const existingAppointment = await Appointment.findOne({
      barber: barberId,
      date: new Date(new Date(date).setUTCHours(0, 0, 0, 0)),
      time,
      status: { $ne: "cancelled" },
    });

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: "This time slot is already booked",
      });
    }

    // Create appointment
    const appointment = await Appointment.create({
      confirmationNumber: generateConfirmationNumber(),
      customer: req.user.id,
      service: serviceId,
      barber: barberId,
      date: new Date(new Date(date).setUTCHours(0, 0, 0, 0)),
      time,
      price: service.price,
      notes: notes || "",
      status: "Booked",
    });

    // Update customer stats
    await Customer.findOneAndUpdate(
      { user: req.user.id },
      {
        $inc: { totalVisits: 1, totalSpent: service.price },
        lastVisit: new Date(new Date(date).setUTCHours(0, 0, 0, 0)),
      }
    );

    // Populate appointment details
    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate("service", "name duration price")
      .populate("barber", "firstName lastName specialty");

    res.status(201).json({
      success: true,
      appointment: populatedAppointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error creating appointment",
      error: error.message,
    });
  }
};

// @desc    Update appointment
// @route   PUT /api/appointments/:id
// @access  Private
export const updateAppointment = async (req, res) => {
  try {
    await connectDB();
    let appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    // Make sure user is appointment owner or admin
    if (
      appointment.customer.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(401).json({
        success: false,
        message: "Not authorized to update this appointment",
      });
    }

    appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("service", "name duration price")
      .populate("barber", "firstName lastName specialty");

    res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating appointment",
      error: error.message,
    });
  }
};

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
// @access  Private/Admin
export const deleteAppointment = async (req, res) => {
  try {
    await connectDB();
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    await appointment.remove();

    res.status(200).json({
      success: true,
      message: "Appointment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting appointment",
      error: error.message,
    });
  }
};

// @desc    Get available time slots
// @route   GET /api/appointments/available/slots
// @access  Public
export const getAvailableSlots = async (req, res) => {
  try {
    await connectDB();
    const { barberId, date } = req.query;

    if (!barberId || !date) {
      return res.status(400).json({
        success: false,
        message: "Please provide barberId and date",
      });
    }

    // All possible time slots
    const allSlots = [
      "9:00 AM",
      "9:30 AM",
      "10:00 AM",
      "10:30 AM",
      "11:00 AM",
      "11:30 AM",
      "12:00 PM",
      "12:30 PM",
      "1:00 PM",
      "1:30 PM",
      "2:00 PM",
      "2:30 PM",
      "3:00 PM",
      "3:30 PM",
      "4:00 PM",
      "4:30 PM",
      "5:00 PM",
      "5:30 PM",
    ];

    // Get booked appointments for this barber on this date
    const bookedAppointments = await Appointment.find({
      barber: barberId,
      date: new Date(date),
      status: { $ne: "cancelled" },
    }).select("time");

    const bookedSlots = bookedAppointments.map((apt) => apt.time);

    // Filter out booked slots
    const availableSlots = allSlots.filter(
      (slot) => !bookedSlots.includes(slot)
    );

    res.status(200).json({
      success: true,
      availableSlots,
      bookedSlots,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching available slots",
      error: error.message,
    });
  }
};
