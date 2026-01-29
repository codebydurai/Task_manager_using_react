import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, editTask, toggleComplete }) {
  return (
    <div className="task-list">
      {tasks.length === 0 && <p>No tasks found</p>}
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          editTask={editTask}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
  );
}

export default TaskList;

