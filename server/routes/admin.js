import express from "express";
const router = express.Router();
import {
  getDashboardStats,
  getAllAppointments,
  getAllCustomers,
} from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/auth.js";

router.use(protect);
router.use(authorize("admin"));

router.get("/stats", getDashboardStats);
router.get("/appointments", getAllAppointments);
router.get("/customers", getAllCustomers);

export default router;
