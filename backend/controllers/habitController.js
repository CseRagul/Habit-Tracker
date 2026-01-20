const Habit = require("../models/habitSchema");
const mongoose = require("mongoose");

// Create a new habit
exports.createHabit = async (req, res) => {
  try {
    const {
      userId,
      name,
      description,
      frequency,
      habitType,
      durationMinutes,
      targetTime,
      allowedWindow,
      taskCategory,
      quantity,
    } = req.body;

    if (!name || name.trim() === "") {
  return res.status(400).json({ error: "Habit name is required" });
}


    const newHabit = new Habit({
      userId,
      name: name,  
      description,
      frequency,
      habitType,
      durationMinutes,
      targetTime,
      allowedWindow,
      taskCategory,
      quantity,
    });

    await newHabit.save();

    res.status(201).json({
      message: "Habit created successfully",
      data: newHabit,
    });
  } catch (err) {
    console.error("Create Habit Error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
// Get habits by user ID
exports.getHabitsByUser = async (req, res) => {
  try {
    console.log("➡️ GET /api/habits HIT");

    console.log("JWT USER OBJECT:", req.user);
    console.log("RAW JWT USER ID:", req.user?.userId);
    console.log("TYPE OF USER ID:", typeof req.user?.userId);

    const userId = new mongoose.Types.ObjectId(req.user.userId);
    console.log("OBJECTID USER ID:", userId);

    const habits = await Habit.find({ userId });
    console.log("HABITS FOUND:", habits.length);

    res.json({ data: habits });
  } catch (err) {
    console.error("❌ GET HABITS ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.updateHabit = async (req, res) => {
    try {
        const { habitId } = req.params;
        const updates = req.body;
        const updatedHabit = await Habit.findByIdAndUpdate(habitId, updates, { new: true });
        res.json({ message: "Habit updated successfully", data: updatedHabit });
    } catch (err) {
        console.error("Update Habit Error:", err.message);
        res.status(500).json({ error: err.message });
    }  
};

// Delete a habit
exports.deleteHabit = async (req, res) => {
    try {
        const { habitId } = req.params;
        await Habit.findById
AndDelete(habitId);
        res.json({ message: "Habit deleted successfully" });
    } catch (err) {
        console.error("Delete Habit Error:", err.message);
        res.status(500).json({ error: err.message });
    }
};
