// controllers/announcement.js
import Announcement from "../../models/announcement.js";
import Activity from "../../models/Activity.js";

export const createAnnouncement = async (req, res) => {
  try {
    const { title, message, visibility, expiresAt } = req.body;

    const announcement = await Announcement.create({
      title,
      message,
      visibility,
      expiresAt,
      author: req.user._id,
    });

    // ✅ Log activity
    await Activity.create({
      user: req.user._id,
      message: `Published announcement: ${title}`,
    });

    res.status(201).json(announcement);
  } catch (err) {
    console.error("Error creating announcement:", err);
    res.status(500).json({ message: "Failed to create announcement" });
  }
};


