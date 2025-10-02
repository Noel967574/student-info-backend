import express from "express";
import { getStats } from "../controllers/adminController.js";
import { authorizeUser, checkRole } from "../middleware/auth.js";

const router = express.Router();

// GET /api/admin/stats → only accessible to admin
router.get("/stats", authorizeUser, checkRole("admin"), getStats);

export default router;
