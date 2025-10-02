import Announcement from "../../models/Announcement.js";

export async function deleteAnnouncement(req, res) {
  try {
    const ann = await Announcement.findById(req.params.id);
    if (!ann) return res.status(404).json({ message: "Not found" });

    if (req.user.role !== "admin" && ann.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}


