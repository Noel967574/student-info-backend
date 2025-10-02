import Announcement from "../../models/Announcement.js";
import { createAnnouncementSchema } from "../../validators/announcementValidator.js";

export async function createAnnouncement(req, res) {
  try {
    const { error } = createAnnouncementSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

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

    res.status(201).json({ message: "Announcement created", announcement });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
