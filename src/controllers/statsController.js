import User from "../models/users/user.js";
import Event from "../models/Event.js";
import Announcement from "../models/announcement.js";
import Activity from "../models/Activity.js";

export async function getStats(req, res) {
  try {
    const students = await User.countDocuments({ role: "regular" });
    const admins = await User.countDocuments({ role: "admin" });
    const events = await Event.countDocuments();
    const announcements = await Announcement.countDocuments();
    const activity = await Activity.countDocuments();

    return res.json({
      students,
      admins,
      events,
      announcements,
      activity,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}
