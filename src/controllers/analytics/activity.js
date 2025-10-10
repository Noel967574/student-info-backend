// controllers/analytics/activity.js
import User from "../../models/users/user.js";
import Announcement from "../../models/announcement.js";
import Event from "../../models/Event.js";

export const getRecentActivity = async (req, res) => {
  try {
    // Fetch recent items (limit 5 from each)
    const users = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name createdAt");

    const announcements = await Announcement.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title createdAt");

    const events = await Event.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title startDate createdAt");

    // Combine and label them
    const merged = [
      ...users.map((u) => ({
        type: "user",
        message: `New Student Registered: ${u.name}`,
        time: u.createdAt,
      })),
      ...announcements.map((a) => ({
        type: "announcement",
        message: `Announcement Published: ${a.title}`,
        time: a.createdAt,
      })),
      ...events.map((e) => ({
        type: "event",
        message: `Event Scheduled: ${e.title}`,
        time: e.startDate || e.createdAt,
      })),
    ].sort((a, b) => new Date(b.time) - new Date(a.time));

    res.json(merged.slice(0, 10)); // Return only the 10 most recent activities
  } catch (err) {
    console.error("Error fetching activity:", err);
    res.status(500).json({ message: "Failed to fetch activity" });
  }
};
