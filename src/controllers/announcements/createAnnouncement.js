import Announcement from "../../models/announcement.js";
import Activity from "../../models/Activity.js";
import { createAnnouncementSchema } from "../../validators/announcementValidator.js";

export async function createAnnouncement(req, res) {
  try {
    const { error } = createAnnouncementSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: "Validation Error",
        message: error.details[0].message,
      });
    }

    const { title, message, visibility, expiresAt } = req.body;
    const now = new Date();
    const isExpired = expiresAt && new Date(expiresAt) < now;

    const announcement = await Announcement.create({
      title,
      message,
      visibility,
      expiresAt,
      author: req.user._id,
      expired: isExpired,
    });

    // ✅ Log activity
    await Activity.create({
      user: req.user._id,
      message: `Published a new ${visibility} announcement: ${title}`,
    });

    res.status(201).json({
      status: "Success",
      message: isExpired
        ? "Announcement created and marked expired"
        : "Announcement created successfully",
      announcement,
    });
  } catch (err) {
    console.error("Error creating announcement:", err);
    res
      .status(500)
      .json({ status: "Error", message: err.message || "Internal server error" });
  }
}


