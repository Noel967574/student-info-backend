import httpStatus from "http-status";
import Event from "../../models/Event.js";

export async function getSingleEvent(req, res) {
  try {
    const { id } = req.params;
    const now = new Date();

    // Find event
    let event = await Event.findById(id).populate("author", "name email");
    if (!event) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ status: "Not Found", message: "Event not found" });
    }

    // Auto-archive if expired
    if (event.endDate < now && !event.archived) {
      event.archived = true;
      await event.save();
    }

    return res.status(httpStatus.OK).json({ status: "Success", event });
  } catch (err) {
    return res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ status: "Error", message: err.message });
  }
}




