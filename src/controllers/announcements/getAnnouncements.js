import httpStatus from "http-status";
import Announcement from "../../models/Announcement.js";

// 📌 Get ALL announcements (admin or staff)
export async function getAnnouncements(req, res) {
  try {
    const announcements = await Announcement.find()
      .populate("author", "name username") // ✅ populate author info
      .sort({ createdAt: -1 });

    return res.status(httpStatus.OK).json({
      status: "Success",
      announcements: announcements || [],
    });
  } catch (err) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: "Error",
      message: err.message,
      announcements: [],
    });
  }
}

// 📌 Get only PUBLIC announcements (for users)
export async function getPublicAnnouncements(req, res) {
  try {
    const announcements = await Announcement.find({ visibility: "public" })
      .populate("author", "name username") // ✅ populate author info
      .sort({ createdAt: -1 });

    return res.status(httpStatus.OK).json({
      status: "Success",
      announcements: announcements || [],
    });
  } catch (err) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: "Error",
      message: err.message,
      announcements: [],
    });
  }
}
