import express from "express";
const router = express.Router();
import {
  getAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  getAvailableSlots,
} from "../controllers/appointmentController.js";
import { protect, authorize } from "../middleware/auth.js";

router
  .route("/")
  .get(protect, getAppointments)
  .post(protect, createAppointment);

router
  .route("/:id")
  .get(protect, getAppointment)
  .put(protect, updateAppointment)
  .delete(protect, authorize("admin"), deleteAppointment);

router.get("/available/slots", getAvailableSlots);

export default router;
