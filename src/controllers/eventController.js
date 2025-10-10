// controllers/event.js
import Event from "../../models/Event.js";
import Activity from "../../models/Activity.js";

export const createEvent = async (req, res) => {
  try {
    const { title, description, type, startDate, endDate, location } = req.body;

    const event = await Event.create({
      title,
      description,
      type,
      startDate,
      endDate,
      location,
      author: req.user._id,
    });

    // ✅ Log activity
    await Activity.create({
      user: req.user._id,
      message: `Created a new event: ${title}`,
    });

    res.status(201).json(event);
  } catch (err) {
    console.error("Error creating event:", err);
    res.status(500).json({ message: "Failed to create event" });
  }
};
