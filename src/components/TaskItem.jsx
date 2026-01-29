import React, { useState } from "react";

function TaskItem({ task, deleteTask, editTask, toggleComplete }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => deleteTask(task.id), 300);
  };

  return (
    <div className={`task-item ${deleting ? "fade-out" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
      />

      {editing ? (
        <input value={text} onChange={(e) => setText(e.target.value)} />
      ) : (
        <span className={task.completed ? "completed" : ""}>
          {task.text}
        </span>
      )}

      {editing ? (
        <button onClick={() => { editTask(task.id, text); setEditing(false); }}>
          Save
        </button>
      ) : (
        <button onClick={() => setEditing(true)}>Edit</button>
      )}

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default TaskItem;

