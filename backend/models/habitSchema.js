const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  frequency: { type: String, enum: ["daily", "weekly", "monthly"], default: "daily" },
  habitType: { type: String, enum: ["time-duration", "time-clock", "task"], required: true },
  durationMinutes: { type: Number, min: 1, max: 1440 },
  targetTime: { type: String },
  allowedWindow: { type: Number },
  taskCategory: { type: String },
  quantity: { type: Number },
  currentStreak: { type: Number, default: 0 },
  maxStreak: { type: Number, default: 0 },
  lastCompletedDate: { type: Date, default: null },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("Habit", habitSchema);
