import { useEffect, useState } from "react";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import { usePreferences } from "./context/PreferencesContext";
import useWindowSize from "./hooks/useWindowSize";

function App() {
  const { theme, setTheme, units, setUnits } = usePreferences();
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem("workouts");
    return saved ? JSON.parse(saved) : [];
  });
  const size = useWindowSize();

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  // Reminder every 1 hour
  useEffect(() => {
    const interval = setInterval(() => {
      alert("⏰ Time to move! Log your activity.");
    }, 60000); // 1 hour

    return () => clearInterval(interval);
  }, []);

  const addWorkout = (workout) => {
    setWorkouts((prev) => [workout, ...prev]);
  };

  return (
    <div className={`app ${theme}`}>
      <h1>🏋️ Fitness Tracker</h1>

      <div className="preferences">
        <label>
          Theme:
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <label>
          Units:
          <select value={units} onChange={(e) => setUnits(e.target.value)}>
            <option value="metric">Metric (kg/km)</option>
            <option value="imperial">Imperial (lb/miles)</option>
          </select>
        </label>
      </div>

      <p className="screen-info">
        Screen: {size.width}px × {size.height}px
      </p>

      <WorkoutForm addWorkout={addWorkout} />
      <WorkoutList workouts={workouts} />
    </div>
  );
}

export default App;
