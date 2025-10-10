import httpStatus from "http-status";
import Event from "../../models/Event.js";
import Activity from "../../models/Activity.js";
import { createEventSchema } from "../../validators/eventValidator.js";

export async function createEvent(req, res) {
  try {
    // Validate input
    const { error } = createEventSchema.validate(req.body);
    if (error) {
      return res
        .status(httpStatus.BAD_REQUEST)
        .json({ status: "Validation Error", message: error.details[0].message });
    }

    const { title, description, type, startDate, endDate, location } = req.body;

    const eventEndDate = endDate || startDate;
    const now = new Date();
    const isExpired = new Date(eventEndDate) < now;

    const event = await Event.create({
      title,
      description,
      type,
      startDate,
      endDate: eventEndDate,
      location,
      author: req.user._id,
      archived: isExpired,
    });

    // ✅ Log admin activity
    await Activity.create({
      user: req.user._id,
      message: `Created a new event: ${title}`,
    });

    return res.status(httpStatus.CREATED).json({
      status: "Success",
      message: isExpired
        ? "Event created and auto-archived (already expired)"
        : "Event created successfully",
      event,
    });
  } catch (err) {
    console.error("Error creating event:", err);
    return res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ status: "Error", message: err.message });
  }
}
