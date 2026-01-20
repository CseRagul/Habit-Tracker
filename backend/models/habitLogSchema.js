const mongoose = require("mongoose");

const habitLogSchema = new mongoose.Schema({
  habitId: { type: mongoose.Schema.Types.ObjectId, ref: "Habit", required: true, index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  logDate: { type: Date, required: true, default: () => new Date() },
  status: { type: String, enum: ["DONE", "MISSED", "SKIPPED"], required: true },
  notes: { type: String, trim: true }
}, { timestamps: true });

habitLogSchema.index({ habitId: 1, logDate: 1 }, { unique: true });

module.exports = mongoose.model("HabitLog", habitLogSchema);
