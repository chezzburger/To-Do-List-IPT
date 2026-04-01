import { useState } from 'react';

function TaskList({ tasks, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  const handleSave = async (id) => {
    if (!editTitle.trim()) return;
    await onUpdate(id, { title: editTitle.trim(), description: editDescription.trim() });
    cancelEdit();
  };

  const handleToggle = (task) => {
    onUpdate(task.id, { completed: !task.completed });
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
    });
  };

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks yet. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
          {editingId === task.id ? (
            // Edit mode
            <div className="task-edit">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="edit-input"
                autoFocus
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="edit-textarea"
                rows={2}
              />
              <div className="task-actions">
                <button className="btn btn-success" onClick={() => handleSave(task.id)}>
                  Save
                </button>
                <button className="btn btn-secondary" onClick={cancelEdit}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            // View mode
            <>
              <div className="task-header">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggle(task)}
                  />
                  <span className="checkmark" />
                </label>
                <div className="task-content">
                  <h3 className={task.completed ? 'strikethrough' : ''}>{task.title}</h3>
                  {task.description && <p className="task-description">{task.description}</p>}
                  <span className="task-date">Created {formatDate(task.created_at)}</span>
                </div>
              </div>
              <div className="task-actions">
                <button className="btn btn-secondary" onClick={() => startEdit(task)}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;