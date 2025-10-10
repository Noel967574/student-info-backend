// controllers/analytics/activityController.js
import Activity from "../../models/Activity.js";

export const getAllActivity = async (req, res) => {
  try {
    const activities = await Activity.find().sort({ time: -1 }).limit(50);
    res.json(activities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch activity" });
  }
};


