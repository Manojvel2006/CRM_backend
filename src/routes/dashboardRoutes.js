import express from "express";
import { getDashboardData, getMonthlyLeads } from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getDashboardData);
router.get("/monthly", protect, getMonthlyLeads);

export default router;
