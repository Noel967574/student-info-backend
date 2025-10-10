import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    type: {
      type: String,
      enum: [
        "exam",
        "meeting",
        "holiday",
        "workshop",
        "seminar",
        "lecture",
        "other",
      ],
      required: true,
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    location: { type: String },
    recurrence: {
      type: String,
      enum: ["none", "daily", "weekly", "monthly"],
      default: "none",
    },
    visibility: {
      type: String,
      enum: ["public", "private"],
      default: "public",
    },
    reminderPolicy: { type: String, default: "30 minutes before" },
    archived: { type: Boolean, default: false },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// ✅ Prevent OverwriteModelError
const Event =
  mongoose.models.Event || mongoose.model("Event", eventSchema);

export default Event;

