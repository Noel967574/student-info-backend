import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true, min: 4, max: 10 },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, min: 10 },
  role: { type: String, enum: ["regular", "admin"], default: "regular" },
}, { timestamps: true });

export default mongoose.model("User", userSchema);


