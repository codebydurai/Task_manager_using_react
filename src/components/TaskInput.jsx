import React, { useState } from "react";

function TaskInput({ addTask }) {
  const [task, setTask] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    addTask(task);
    setTask("");
  };

  return (
   <form className="task-input" onSubmit={submitHandler}>
  <input
    type="text"
    placeholder="Add a new task..."
    value={task}
    onChange={(e) => setTask(e.target.value)}
  />
  <button type="submit">➕ Add Task</button>
</form>

  );
}

export default TaskInput;

