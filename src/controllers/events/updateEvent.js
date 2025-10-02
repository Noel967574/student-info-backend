import httpStatus from "http-status";
import Event from "../../models/Event.js";
import { updateEventSchema } from "../../validators/eventValidator.js";

export async function updateEvent(req, res) {
  try {
    // Validate body
    const { error } = updateEventSchema.validate(req.body);
    if (error) {
      return res
        .status(httpStatus.BAD_REQUEST)
        .json({ status: "Validation Error", message: error.details[0].message });
    }

    const { id } = req.params;

    // Update event
    let updated = await Event.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate("author", "name email");

    if (!updated) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ status: "Not Found", message: "Event not found" });
    }

    // Auto-archive if expired
    const now = new Date();
    if (updated.endDate < now && !updated.archived) {
      updated.archived = true;
      await updated.save();
    }

    return res
      .status(httpStatus.OK)
      .json({ status: "Success", event: updated });
  } catch (err) {
    return res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ status: "Error", message: err.message });
  }
}




