import { useState } from "react";

const WorkoutForm = ({ addWorkout }) => {
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");
  const [exercise, setExercise] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!steps && !calories && !exercise) return;
    addWorkout({
      id: Date.now(),
      steps: Number(steps),
      calories: Number(calories),
      exercise,
    });
    setSteps("");
    setCalories("");
    setExercise("");
  };

  return (
    <form className="workout-form" onSubmit={handleSubmit}>
      <input
        type="number"
        placeholder="Steps"
        value={steps}
        onChange={(e) => setSteps(e.target.value)}
      />
      <input
        type="number"
        placeholder="Calories"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
      />
      <input
        type="text"
        placeholder="Exercise"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />
      <button type="submit">Add Workout</button>
    </form>
  );
};

export default WorkoutForm;
