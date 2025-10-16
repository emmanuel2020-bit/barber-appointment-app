import express from "express";

import {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";

const router = express.Router();
import { protect, authorize } from "../middleware/auth.js";

router
  .route("/")
  .get(getServices)
  .post(protect, authorize("admin"), createService);

router
  .route("/:id")
  .get(getService)
  .put(protect, authorize("admin"), updateService)
  .delete(protect, authorize("admin"), deleteService);

export default router;
