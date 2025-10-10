import express from "express";
import { getUserStats } from "../controllers/analytics/userStats.js";
import { getRecentActivity } from "../controllers/analytics/activity.js";
import { authorizeUser, checkRole } from "../middleware/auth.js";

const router = express.Router();

// Admin dashboard stats
router.get("/admin/stats", authorizeUser, checkRole("admin"), getUserStats);

// Admin recent activity
router.get("/admin/activity", authorizeUser, checkRole("admin"), getRecentActivity);

export default router;


