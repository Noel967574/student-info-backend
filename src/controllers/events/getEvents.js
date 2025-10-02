// controllers/events/getEvents.js
import httpStatus from "http-status";
import Event from "../../models/Event.js";

export async function getEvents(req, res) {
  try {
    const { archive } = req.query; // "true" or "false"
    const now = new Date();

    // ✅ Automatically mark expired events as archived
    await Event.updateMany(
      { endDate: { $lt: now }, archived: { $ne: true } },
      { archived: true }
    );

    // ✅ Build query
    const query = {};
    if (archive === "true") {
      query.archived = true; // expired events
    } else {
      query.archived = { $ne: true };
      query.endDate = { $gte: now }; // only upcoming/active
    }

    const events = await Event.find(query)
      .populate("author", "name email")
      .sort({ startDate: 1, createdAt: -1 });

    return res.status(httpStatus.OK).json({ status: "Success", events });
  } catch (err) {
    return res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ status: "Error", message: err.message });
  }
}



