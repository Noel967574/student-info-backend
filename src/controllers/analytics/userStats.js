import User from "../../models/users/user.js";
import Announcement from "../../models/Announcement.js";
import Event from "../../models/Event.js";

const getUserStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAnnouncements = await Announcement.countDocuments();
    const totalEvents = await Event.countDocuments();

    // Example: activity = announcements + events (adjust if needed)
    const totalActivity = totalAnnouncements + totalEvents;

    res.json({
      students: totalUsers,          // feeds "Total Students" card
      announcements: totalAnnouncements,
      events: totalEvents,
      activity: totalActivity,
    });
  } catch (err) {
    console.error("Error fetching stats:", err);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};

export { getUserStats };
