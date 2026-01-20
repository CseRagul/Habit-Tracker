import React, { useEffect, useState } from "react";

const DailyLog = () => {
  const [habits, setHabits] = useState([]);
  
  const fetchHabits = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      console.error("No token found. Please log in.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/dailylogs", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Fetch failed:", errorData);
        return;
      }

      const data = await res.json();
      setHabits(data.data || []);
      
    } catch (err) {
      console.error("Error fetching habits:", err);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();

  return (
    <div>
      <center><h2>Habit Tracking</h2></center>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Habit</th>
            {Array.from({ length: getDaysInMonth(0, 2026) }, (_, i) => (
              <th key={i + 1}>{i + 1}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {habits.map((habit) => (
            <tr key={habit.habitId || habit._id}>
              <td>{habit.name}</td>
              {Array.from({ length: getDaysInMonth(0, 2026) }, (_, i) => {
                const dateStr = `2026-01-${String(i + 1).padStart(2, "0")}`;
                const log = habit.logs?.find((l) => l.date === dateStr);
                let display = "-";
                if (log) {
                  display =
                    log.status === "DONE"
                      ? "✔"
                      : log.status === "MISSED"
                      ? "✘"
                      : log.status === "SKIPPED"
                      ? "⏭"
                      : "-";
                }
                return <td key={i}>{display}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DailyLog;
