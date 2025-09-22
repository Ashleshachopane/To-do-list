import React, { useState, useEffect } from "react";
import {
  FaTrash,
  FaPlus,
  FaCheckCircle,
  FaVolumeUp,
  FaEdit,
  FaSun,
  FaMoon,
  FaBroom,
} from "react-icons/fa";
import "./Dashboard.css";

export default function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState("");
  const [newCategory, setNewCategory] = useState("General");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editText, setEditText] = useState("");

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // 🎵 Sound on completion
  const playSound = () => {
    const audio = new Audio(
      "https://www.fesliyanstudios.com/play-mp3/4386"
    );
    audio.play();
  };

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask,
        category: newCategory,
        done: false,
      },
    ]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
    playSound();
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.done));
  };

  // 🗣 Read task aloud
  const readTask = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  // ✏️ Edit task
  const startEditing = (task) => {
    setEditingTask(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editText } : task
      )
    );
    setEditingTask(null);
    setEditText("");
  };

  const filteredTasks = tasks
    .filter((t) => {
      if (filter === "done") return t.done;
      if (filter === "notdone") return !t.done;
      return true;
    })
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className={`dashboard ${darkMode ? "dark" : ""}`}>
      <aside className="sidebar">
        <h2>Tasker</h2>
        <ul>
          <li
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All Tasks
          </li>
          <li
            className={filter === "done" ? "active" : ""}
            onClick={() => setFilter("done")}
          >
            Completed
          </li>
          <li
            className={filter === "notdone" ? "active" : ""}
            onClick={() => setFilter("notdone")}
          >
            Pending
          </li>
        </ul>
        <button className="logout" onClick={onLogout}>
          Logout
        </button>
        <button
          className="mode-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </aside>

      <main className="main-content">
        <h1>All your tasks</h1>

        {/* 🔍 Search */}
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />

        <div className="task-list">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`task-card ${task.done ? "done-card" : ""}`}
            >
              <div className="task-info">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                {editingTask === task.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" ? saveEdit(task.id) : null
                    }
                  />
                ) : (
                  <span className={task.done ? "done" : ""}>{task.text}</span>
                )}
                <span className={`category ${task.category.toLowerCase()}`}>
                  {task.category}
                </span>
              </div>

              <div className="task-actions">
                <button
                  onClick={() =>
                    editingTask === task.id
                      ? saveEdit(task.id)
                      : startEditing(task)
                  }
                  className="icon-btn"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => readTask(task.text)}
                  className="icon-btn"
                >
                  <FaVolumeUp />
                </button>
                {task.done && (
                  <FaCheckCircle className="completed-icon" color="green" />
                )}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="icon-btn delete"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="add-task">
          <input
            type="text"
            placeholder="Add a task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          >
            <option>General</option>
            <option>Work</option>
            <option>Home</option>
            <option>Study</option>
          </select>
          <button onClick={addTask} className="add-btn">
            <FaPlus />
          </button>
        </div>

        {tasks.some((t) => t.done) && (
          <button onClick={clearCompleted} className="clear-btn">
            <FaBroom /> Clear Completed
          </button>
        )}
      </main>
    </div>
  );
}
