import Announcement from "../../models/announcement.js";
import { updateAnnouncementSchema } from "../../validators/announcementValidator.js";

export async function updateAnnouncement(req, res) {
  try {
    const { error } = updateAnnouncementSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const updated = await Announcement.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Updated successfully", announcement: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}



