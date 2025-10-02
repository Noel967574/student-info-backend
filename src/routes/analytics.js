import express from "express";
import { getUserStats } from "../controllers/analytics/userStats.js";
import { authorizeUser, checkRole } from "../middleware/auth.js";

const router = express.Router();

// Admin dashboard stats
router.get("/admin/stats", authorizeUser, checkRole("admin"), getUserStats);

export default router;
