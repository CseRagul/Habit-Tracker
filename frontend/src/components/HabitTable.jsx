import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const HabitTable = () => {
  const [habits, setHabits] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  console.log("TOKEN:", token);
console.log("USER ID:", userId);

  const fetchHabits = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/habits", {
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  }
});


    const data = await response.json();
    console.log("FETCH HABITS RESPONSE:", data);

    setHabits(data.data || []);
  } catch (err) {
    console.error("Fetch error:", err);
  }
};



  useEffect(() => {
    if (token && userId) {
      fetchHabits();
    }
  }, []); // ✅ RUN ONCE ONLY

  return (
    <div>
      <center><h2>Habit Table Component</h2></center>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Habit Name</th>
            <th>Frequency</th>
            <th>Start Date</th>
            <th>Status</th>
            <th>Goal</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {habits.length === 0 ? (
            <tr>
              <td colSpan="6" align="center">No habits found</td>
            </tr>
          ) : (
            habits.map((habit) => (
              <tr key={habit._id}>
                <td>{habit.name}</td>
                <td>{habit.frequency || "-"}</td>
                <td>{new Date(habit.createdAt).toLocaleDateString()}</td>
                <td>{habit.isActive ? "Active" : "Inactive"}</td>
                <td>
                  {habit.habitType === "task"
                    ? habit.quantity
                    : habit.habitType?.includes("time")
                    ? habit.durationMinutes || habit.allowedWindow
                    : "-"}
                </td>
                <td>
                  <button onClick={() => navigate("/DailyLog")}>Edit</button>
                  <button>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default HabitTable;
