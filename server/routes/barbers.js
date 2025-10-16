import express from "express";

import {
  getBarbers,
  getBarber,
  createBarber,
  updateBarber,
  deleteBarber,
} from "../controllers/barberController.js";

import { protect, authorize } from "../middleware/auth.js";
const router = express.Router();

router
  .route("/")
  .get(getBarbers)
  .post(protect, authorize("admin"), createBarber);

router
  .route("/:id")
  .get(getBarber)
  .put(protect, authorize("admin"), updateBarber)
  .delete(protect, authorize("admin"), deleteBarber);

export default router;
