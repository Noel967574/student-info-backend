import Announcement from "../../models/announcement.js";

export async function getSingleAnnouncement(req, res) {
  try {
    const ann = await Announcement.findById(req.params.id).populate("author", "name email");
    if (!ann) return res.status(404).json({ message: "Not found" });
    res.json({ announcement: ann });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}



