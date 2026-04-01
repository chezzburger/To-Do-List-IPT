import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { fetchTasks, createTask, updateTask, deleteTask } from './api';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setError('');
      const response = await fetchTasks();
      setTasks(response.data);
    } catch {
      setError('Could not load tasks. Make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data) => {
    const response = await createTask(data);
    setTasks((prev) => [response.data, ...prev]);
  };

  const handleUpdate = async (id, data) => {
    const response = await updateTask(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? response.data : t)));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 My To-Do List</h1>
        <p className="stats">
          {completedCount} of {tasks.length} tasks completed
        </p>
      </header>

      <main className="app-main">
        <TaskForm onTaskCreated={handleCreate} />

        <div className="filter-bar">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p className="loading">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
}

export default App;