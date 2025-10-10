// controllers/eventController.js
import Activity from "../models/Activity.js";

export const createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);

    // log activity
    await Activity.create({
      message: `New event created: ${event.title}`,
      user: req.user._id, // if you track users
    });

    res.json(event);
  } catch (err) {
    res.status(500).json({ message: "Failed to create event" });
  }
};
