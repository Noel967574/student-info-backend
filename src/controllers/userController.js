import Student from "../models/users/user.js";
import { io } from "../index.js";

export const registerStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);

    // ✅ After saving, update stats in real-time
    const count = await Student.countDocuments();
    io.emit("statsUpdated", { students: count });

    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


