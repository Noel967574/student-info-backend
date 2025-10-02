import express from "express";
import { authorizeUser } from "../middleware/auth.js";
import { createEvent } from "../controllers/events/createEvent.js";
import { getEvents } from "../controllers/events/getEvents.js";
import { getSingleEvent } from "../controllers/events/getSingleEvent.js";
import { updateEvent } from "../controllers/events/updateEvent.js";
import { deleteEvent } from "../controllers/events/deleteEvent.js";

const router = express.Router();

// Public
router.get("/", getEvents);          // ✅ Handles active + archived
router.get("/:id", getSingleEvent);

// Protected
router.post("/", authorizeUser, createEvent);
router.put("/:id", authorizeUser, updateEvent);
router.delete("/:id", authorizeUser, deleteEvent);

export default router;



