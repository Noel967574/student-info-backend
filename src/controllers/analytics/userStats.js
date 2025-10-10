import User from "../../models/users/user.js";
import Announcement from "../../models/announcement.js";
import Event from "../../models/Event.js";

export const getUserStats = async (req, res) => {
  try {
    // Count users (students and admins)
    const totalStudents = await User.countDocuments({ role: "regular" });
    const totalAdmins = await User.countDocuments({ role: "admin" });

    // --- Optimized Announcement Counting ---
    // Use countDocuments() for total and visibility-specific counts
    const totalAnnouncements = await Announcement.countDocuments({});
    const publicAnnouncements = await Announcement.countDocuments({ visibility: "public" });
    
    // Calculate private count by subtraction (faster than another database query)
    const privateAnnouncements = totalAnnouncements - publicAnnouncements;

    // --- Optimized Event Counting ---
    const totalEvents = await Event.countDocuments({});
    const publicEvents = await Event.countDocuments({ visibility: "public" });
    
    // Calculate private count by subtraction
    const privateEvents = totalEvents - publicEvents;

    // total activity = students + announcements + events
    const totalActivity = totalStudents + totalAnnouncements + totalEvents;

    res.status(200).json({
      students: totalStudents,
      admins: totalAdmins,
      announcements: {
        total: totalAnnouncements,
        public: publicAnnouncements,
        private: privateAnnouncements,
      },
      events: {
        total: totalEvents,
        public: publicEvents,
        private: privateEvents,
      },
      activity: totalActivity,
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ message: "Failed to fetch stats", error });
  }
};
