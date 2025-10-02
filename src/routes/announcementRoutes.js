import express from "express";
import { authorizeUser } from "../middleware/auth.js";
import { createAnnouncement } from "../controllers/announcements/createAnnouncement.js";
import { getAnnouncements, getPublicAnnouncements } from "../controllers/announcements/getAnnouncements.js";
import { getSingleAnnouncement } from "../controllers/announcements/getSingleAnnouncement.js";
import { updateAnnouncement } from "../controllers/announcements/updateAnnouncement.js";
import { deleteAnnouncement } from "../controllers/announcements/deleteAnnouncement.js";

const router = express.Router();

// ✅ Public announcements (no auth required)
router.get("/public", getPublicAnnouncements);

// ✅ All announcements (admin only if you want)
router.get("/", getAnnouncements);

// ✅ Single announcement by ID
router.get("/:id", getSingleAnnouncement);

// ✅ Create, Update, Delete (auth required)
router.post("/", authorizeUser, createAnnouncement);
router.put("/:id", authorizeUser, updateAnnouncement);
router.delete("/:id", authorizeUser, deleteAnnouncement);

export default router;
