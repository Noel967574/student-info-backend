// routes/admin.js (or analytics route)
import express from "express";
import { getAllActivity } from "../controllers/analytics/activityController.js";
import { authorizeUser, checkRole } from "../middleware/auth.js";

const router = express.Router();

router.get("/admin/activity", authorizeUser, checkRole("admin"), getAllActivity);

export default router;
