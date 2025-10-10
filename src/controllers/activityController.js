import Activity from "../models/Activity.js";

export const getRecentActivity = async (req, res) => {
  try {
    const activities = await Activity.find()
      .populate("user", "name email") // optional
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
