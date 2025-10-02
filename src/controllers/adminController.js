import User from "../models/users/user.js";
import Event from "../models/Event.js";
// ⚠️ If you later add Announcement model, import it here

export async function getStats(req, res) {
  try {
    const students = await User.countDocuments({ role: "regular" });
    const admins = await User.countDocuments({ role: "admin" });
    const events = await Event.countDocuments({ archived: false });

    const activity = students + admins + events; // simple activity metric

    return res.json({
      students,
      admins,
      events,
      activity,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}





