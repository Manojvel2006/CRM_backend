import express from "express";
import {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
} from "../controllers/leadController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(protect, createLead)   // Create
  .get(protect, getLeads);     // Get all

router.route("/:id")
  .get(protect, getLeadById)   // Get single
  .put(protect, updateLead)    // Update
  .delete(protect, deleteLead); // Delete

export default router;
