import express from "express";

import {
  getBarbers,
  getBarber,
  createBarber,
  updateBarber,
  deleteBarber,
  getMyProfile,
  updateMyProfile,
} from "../controllers/barberController.js";

import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

// Public route
router.route("/").get(getBarbers);

// Barber's own profile routes
router
  .route("/profile/me")
  .get(protect, authorize("barber"), getMyProfile)
  .put(protect, authorize("barber"), updateMyProfile);

// Admin routes
router.route("/").post(protect, authorize("admin"), createBarber);

router
  .route("/:id")
  .get(getBarber)
  .put(protect, authorize("admin"), updateBarber)
  .delete(protect, authorize("admin"), deleteBarber);

export default router;
