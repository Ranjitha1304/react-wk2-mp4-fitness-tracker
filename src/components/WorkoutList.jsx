const WorkoutList = ({ workouts }) => {
  return (
    <div className="workout-list">
      {workouts.length === 0 ? (
        <p>No workouts logged yet.</p>
      ) : (
        workouts.map((w) => (
          <div key={w.id} className="workout-card">
            <p><strong>Steps:</strong> {w.steps}</p>
            <p><strong>Calories:</strong> {w.calories}</p>
            <p><strong>Exercise:</strong> {w.exercise}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default WorkoutList;
