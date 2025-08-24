import React, { useState, useEffect } from "react";
import "./App.css";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [input, setInput] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (input.trim() !== "") {
      setTasks([...tasks, { text: input, completed: false }]);
      setInput("");
    }
  };

  const updateTask = () => {
    if (input.trim() !== "") {
      const updatedTasks = tasks.map((task, i) =>
        i === currentIndex ? { ...task, text: input } : task
      );
      setTasks(updatedTasks);
      setInput("");
      setIsEditing(false);
      setCurrentIndex(null);
    }
  };

  const editTask = (index) => {
    setInput(tasks[index].text);
    setIsEditing(true);
    setCurrentIndex(index);
  };

  const toggleTask = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="app">
      <div className="todo-box">
        <h1>My To-Do List</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          {isEditing ? (
            <button className="update-btn" onClick={updateTask}>
              <FaEdit /> Update
            </button>
          ) : (
            <button className="add-btn" onClick={addTask}>
              <FaPlus /> Add
            </button>
          )}
        </div>

        <ul className="task-list">
          {tasks.map((task, index) => (
            <li key={index} className="task-item">
              <span
                className={task.completed ? "completed" : ""}
                onClick={() => toggleTask(index)}
              >
                {task.text}
              </span>
              <div className="actions">
                <button className="done-btn" onClick={() => toggleTask(index)}>
                  {task.completed ? "✔ Done" : "Mark Done"}
                </button>
                <button className="edit-btn" onClick={() => editTask(index)}>
                  <FaEdit />
                </button>
                <button className="delete-btn" onClick={() => deleteTask(index)}>
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
