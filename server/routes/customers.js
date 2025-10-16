import express from "express";
import {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// All routes below are protected and admin-only
router.use(protect);
router.use(authorize("admin"));

router.route("/").get(getCustomers).post(createCustomer);

router
  .route("/:id")
  .get(getCustomer)
  .put(updateCustomer)
  .delete(deleteCustomer);

export default router;
