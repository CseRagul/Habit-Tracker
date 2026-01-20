const Habit = require("../models/habitSchema");
const HabitLog = require("../models/habitLogSchema");

const getDailyLogsByUser = async (req, res) => {
  try {
    const userId = req.user.userId;

    const habits = await Habit.find({
      userId,
      isActive: true
    }).lean();

    const result = await Promise.all(
      habits.map(async (habit) => {
        const logs = await HabitLog.find({
          habitId: habit._id,
          userId
        }).lean();

        return {
          habitId: habit._id,
          name: habit.name,
          currentStreak: habit.currentStreak,
          maxStreak: habit.maxStreak,
          logs: logs.map(l => ({
            date: l.logDate.toISOString().split("T")[0],
            status: l.status
          }))
        };
      })
    );

    res.json({ data: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createDailyLog = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { habitId, status } = req.body;

    if (!habitId || !status) {
      return res.status(400).json({ error: "habitId and status required" });
    }

    const habit = await Habit.findOne({ _id: habitId, userId });
    if (!habit) {
      return res.status(404).json({ error: "Habit not found" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await HabitLog.findOne({ habitId, logDate: today });
    if (existing) {
      return res.status(400).json({ error: "Already logged today" });
    }

    const log = new HabitLog({ habitId, userId, status });
    await log.save();

    res.status(201).json({ message: "Logged successfully", data: log });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getDailyLogsByUser,
  createDailyLog
};
