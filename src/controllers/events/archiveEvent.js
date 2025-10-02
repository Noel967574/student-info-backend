// controllers/events/archiveEvent.js
import Event from "../../models/Event.js";
import httpStatus from "http-status";

export async function archiveEvent(req, res) {
  try {
    const { id } = req.params;

    // ✅ find event
    const event = await Event.findById(id);
    if (!event) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ status: "Not Found", message: "Event not found" });
    }

    // ✅ toggle archived
    event.archived = !event.archived;
    await event.save();

    return res.status(httpStatus.OK).json({
      status: "Success",
      event,
      message: event.archived
        ? "Event archived"
        : "Event unarchived",
    });
  } catch (err) {
    return res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ status: "Error", message: err.message });
  }
}
