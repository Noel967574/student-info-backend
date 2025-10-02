import httpStatus from "http-status";
import Event from "../../models/Event.js";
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

    // Default endDate = startDate if not provided
    const eventEndDate = endDate || startDate;

    // Auto-archive if event is already expired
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
      archived: isExpired, // archive immediately if expired
    });

    return res
      .status(httpStatus.CREATED)
      .json({
        status: "Success",
        event,
        message: isExpired ? "Event created and auto-archived (expired)" : "Event created",
      });
  } catch (err) {
    return res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ status: "Error", message: err.message });
  }
}



