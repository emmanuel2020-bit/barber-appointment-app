import express from "express";
const router = express.Router();
import {
  getDashboardStats,
  getAllAppointments,
  getAllCustomers,
  getAllUsers,
  updateBarberStatus,
  deleteBarber,
} from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/auth.js";

router.use(protect);
router.use(authorize("admin"));

router.get("/stats", getDashboardStats);
router.get("/appointments", getAllAppointments);
router.get("/customers", getAllCustomers);
router.get("/users", getAllUsers);
router.patch("/barbers/:id/status", updateBarberStatus);
router.delete("/barbers/:id", deleteBarber);

export default router;
