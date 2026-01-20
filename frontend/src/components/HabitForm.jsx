import React, { useState } from "react";

const HabitForm = () => {
  const [formData, setFormData] = useState({
    habitName: "",
    description: "",
    frequency: "",
    durationMinutes: "",
    targetTime: "",
    allowedWindow: "",
    taskCategory: "",
    quantity: "",
  });

  const [habitType, setHabitType] = useState("");
  const [timeType, setTimeType] = useState("");

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId"); // must be included

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("User not logged in");
      return;
    }

    // Determine habit type
    let habitTypeValue = habitType;
    if (habitType === "time") {
      habitTypeValue = timeType === "timer" ? "time-duration" : "time-clock";
    }

    // Prepare data
    const dataToSend = {
      userId,
      name: formData.habitName.trim(),
      habitType: habitTypeValue,
      description: formData.description.trim() || "",
      durationMinutes: formData.durationMinutes ? Number(formData.durationMinutes) : null,
      targetTime: formData.targetTime || null,
      allowedWindow: formData.allowedWindow ? Number(formData.allowedWindow) : null,
      taskCategory: formData.taskCategory || null,
      quantity: formData.quantity ? Number(formData.quantity) : null,
    };

    try {
      const response = await fetch("http://localhost:5000/api/habits/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dataToSend),
      });

      const result = await response.json();
      console.log("Server response:", result);

      if (!response.ok) {
        alert(result.error || "Failed to create habit");
        return;
      }

      alert("Habit created successfully!");

      // Reset form
      setFormData({
        habitName: "",
        description: "",
        frequency: "",
        durationMinutes: "",
        targetTime: "",
        allowedWindow: "",
        taskCategory: "",
        quantity: "",
      });
      setHabitType("");
      setTimeType("");
    } catch (err) {
      console.error("Network or server error:", err);
      alert("Error creating habit. Try again.");
    }
  };

  return (
    <div>
      <h1>Add New Habit</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="habitName"
          placeholder="Habit Name"
          required
          value={formData.habitName}
          onChange={(e) => setFormData({ ...formData, habitName: e.target.value })}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          required
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
        <select
          name="frequency"
          required
          value={formData.frequency}
          onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
        >
          <option value="">Select Frequency</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>

        <select
          value={habitType}
          required
          onChange={(e) => {
            setHabitType(e.target.value);
            setTimeType("");
          }}
        >
          <option value="">Select Habit Type</option>
          <option value="time">Time-Based</option>
          <option value="task">Task-Based</option>
        </select>

        {/* Time-Based */}
        {habitType === "time" && (
          <div>
            <select
              value={timeType}
              required
              onChange={(e) => setTimeType(e.target.value)}
            >
              <option value="">Select Time Type</option>
              <option value="timer">Timer (Duration)</option>
              <option value="clock">Clock (Specific Time)</option>
            </select>

            {timeType === "timer" && (
              <div>
                <label>Duration (minutes):</label>
                <input
                  type="number"
                  placeholder="e.g., 45"
                  required
                  value={formData.durationMinutes}
                  onChange={(e) => setFormData({ ...formData, durationMinutes: e.target.value })}
                />
              </div>
            )}

            {timeType === "clock" && (
              <div>
                <label>Target Time:</label>
                <input
                  type="time"
                  required
                  value={formData.targetTime}
                  onChange={(e) => setFormData({ ...formData, targetTime: e.target.value })}
                />
                <label>Allowed Window (minutes):</label>
                <input
                  type="number"
                  placeholder="e.g., 15"
                  required
                  value={formData.allowedWindow}
                  onChange={(e) => setFormData({ ...formData, allowedWindow: e.target.value })}
                />
              </div>
            )}
          </div>
        )}

        {/* Task-Based */}
        {habitType === "task" && (
          <div>
            <label>Task Category:</label>
            <input
              type="text"
              placeholder="e.g., Reading"
              required
              value={formData.taskCategory}
              onChange={(e) => setFormData({ ...formData, taskCategory: e.target.value })}
            />
            <label>Quantity:</label>
            <input
              type="number"
              placeholder="e.g., 10 pages"
              required
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            />
          </div>
        )}

        <button type="submit">Create Habit</button>
      </form>
    </div>
  );
};

export default HabitForm;
