// TaskItem.js
import React from "react";
import "./TaskItem.css";
import { FaTrashAlt } from "react-icons/fa";

function TaskItem({ task, onDelete, onToggle }) {
  return (
    <div className="task-card">
      <div className="task-left">
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => onToggle(task.id)} 
        />
        <span className={task.completed ? "task-completed" : ""}>
          {task.text}
        </span>
        <span className={`category-tag ${task.category.toLowerCase()}`}>
          {task.category}
        </span>
      </div>

      <div className="task-right">
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          <FaTrashAlt />
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
