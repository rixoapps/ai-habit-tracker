import { useState } from 'react';
import './App.css';

function App() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState('');

  const addHabit = () => {
    if (newHabit.trim()) {
      setHabits([...habits, { id: Date.now(), name: newHabit, completed: false }]);
      setNewHabit('');
    }
  };

  const toggleComplete = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  return (
    <div className="app">
      <header>
        <h1>Habit Tracker</h1>
      </header>
      <main>
        <section className="input-section">
          <input
            type="text"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            placeholder="Add a new habit"
          />
          <button onClick={addHabit}>Add</button>
        </section>
        <section className="habits-section">
          {habits.map((habit) => (
            <div key={habit.id} className={`habit-card ${habit.completed ? 'completed' : ''}`}>
              <span>{habit.name}</span>
              <button onClick={() => toggleComplete(habit.id)}>
                {habit.completed ? 'Undo' : 'Complete'}
              </button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
