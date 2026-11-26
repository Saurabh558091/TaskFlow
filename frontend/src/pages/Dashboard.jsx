
import { useEffect, useState } from "react";
import "./Dashboard.css";
import API from "../services/api";

function Dashboard() {
 const [tasks, setTasks] = useState([]);

 const [loading, setLoading] = useState(true);
 const [error, setError] = useState("");

 useEffect(() => {
  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data.tasks || []);
    } catch (error) {
      console.log("FETCH TASKS ERROR:", error);
      setError(
        error.response?.data?.message ||
        "Tasks load nahi ho paaye."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchTasks();
}, []);

  const [newTask, setNewTask] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showInput, setShowInput] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
const [editTitle, setEditTitle] = useState("");
const [editCategory, setEditCategory] = useState("Personal");

const completed = tasks.filter(task => task.completed).length;
const [dueDate, setDueDate] = useState("");

const progress = tasks.length
  ? Math.round((completed / tasks.length) * 100)
  : 0;

const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesStatus =
    filterStatus === "All" ||
    (filterStatus === "Pending" && !task.completed) ||
    (filterStatus === "Completed" && task.completed);

  return matchesSearch && matchesStatus;
});

const addTask = async () => {
  if (!newTask.trim()) return;

  try {
    const response = await API.post("/tasks", {
  title: newTask.trim(),
  category: "Personal",
  dueDate: dueDate || null,
});

    setTasks((prevTasks) => [
      response.data.task,
      ...prevTasks,
    ]);

    setNewTask("");
setDueDate("");
setShowInput(false);
setError("");
  } catch (error) {
    console.log("ADD TASK ERROR:", error);
    setError(
      error.response?.data?.message ||
      "Task add nahi ho paaya."
    );
  }
};

  const toggleTask = async (id) => {
  const task = tasks.find((item) => item._id === id);

  if (!task) return;

  try {
    const response = await API.put(`/tasks/${id}`, {
      completed: !task.completed,
    });

    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item._id === id ? response.data.task : item
      )
    );
  } catch (error) {
    console.log("UPDATE TASK ERROR:", error);
    setError(
      error.response?.data?.message ||
      "Task update nahi ho paaya."
    );
  }
};
  const startEditing = (task) => {
  setEditingTask(task._id);
  setEditTitle(task.title || "");
  setEditCategory(task.category || "Personal");
};
const saveEditedTask = async () => {
  if (!editTitle.trim()) {
    setError("Task title cannot be empty.");
    return;
  }

  try {
    const response = await API.put(`/tasks/${editingTask}`, {
      title: editTitle.trim(),
      category: editCategory,
    });

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task._id === editingTask ? response.data.task : task
      )
    );

    setEditingTask(null);
    setEditTitle("");
    setEditCategory("Personal");
    setError("");
  } catch (error) {
    console.log("EDIT TASK ERROR:", error);

    setError(
      error.response?.data?.message ||
      "Task update nahi ho paaya."
    );
  }
};
  const deleteTask = async (id) => {
    const startEditing = (task) => {
  console.log("EDIT CLICKED:", task);

  setEditingTask(task._id);
  setEditTitle(task.title || "");
  setEditCategory(task.category || "Personal");
};
const saveEditedTask = async () => {
  if (!editTitle.trim()) {
    setError("Task title cannot be empty.");
    return;
  }

  try {
    const response = await API.put(`/tasks/${editingTask}`, {
      title: editTitle.trim(),
      category: editCategory,
    });

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task._id === editingTask ? response.data.task : task
      )
    );

    setEditingTask(null);
    setEditTitle("");
    setEditCategory("Personal");
    setError("");
  } catch (error) {
    console.log("EDIT TASK ERROR:", error);
    setError(
      error.response?.data?.message ||
      "Task update nahi ho paaya."
    );
  }
};
  try {
    await API.delete(`/tasks/${id}`);

    setTasks((prevTasks) =>
      prevTasks.filter((task) => task._id !== id)
    );

    setError("");
  } catch (error) {
    console.log("DELETE TASK ERROR:", error);
    setError(
      error.response?.data?.message ||
      "Task delete nahi ho paaya."
    );
  }
};
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✓</div>
          <span>TaskFlow</span>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <a className="nav-link active" href="#overview">
            <span>▦</span> Overview
          </a>
          <a className="nav-link" href="#tasks">
            <span>✓</span> My Tasks
          </a>
          <a className="nav-link" href="#progress">
            <span>◷</span> Progress
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <div className="avatar">
              {(user?.name || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || "TaskFlow User"}</strong>
              <small>Personal Workspace</small>
            </div>
          </div>

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/";
            }}
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main" id="overview">
        <header className="topbar">
          <div>
            <p className="topbar-date">YOUR WORKSPACE</p>
            <h2>Dashboard</h2>
          </div>
          <div className="topbar-right">
            <div className="top-avatar">
              {(user?.name || "U").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <span className="welcome-tag">✦ YOUR PRODUCTIVITY SPACE</span>
            <h1>
              Good to see you, {user?.name?.split(" ")[0] || "there"}!
            </h1>
            <p>Small steps every day lead to big achievements.</p>
          </div>
          <div className="welcome-art">✦</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Tasks</span>
              <span className="stat-icon purple">▤</span>
            </div>
            <h2>{tasks.length}</h2>
            <p>Tasks in your workspace</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed</span>
              <span className="stat-icon green">✓</span>
            </div>
            <h2>{completed}</h2>
            <p>Tasks successfully finished</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending</span>
              <span className="stat-icon orange">◷</span>
            </div>
            <h2>{tasks.length - completed}</h2>
            <p>Tasks waiting for you</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="tasks-panel" id="tasks">
            <div className="panel-heading">
              <div className="search-box">
  <input
    type="text"
    placeholder="Search your tasks..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>
<div className="filter-buttons">
  <button
    className={filterStatus === "All" ? "active" : ""}
    onClick={() => setFilterStatus("All")}
  >
    All
  </button>

  <button
    className={filterStatus === "Pending" ? "active" : ""}
    onClick={() => setFilterStatus("Pending")}
  >
    Pending
  </button>

  <button
    className={filterStatus === "Completed" ? "active" : ""}
    onClick={() => setFilterStatus("Completed")}
  >
    Completed
  </button>
</div>
              <div>
                <span className="section-eyebrow">STAY ON TRACK</span>
                <h2>Your Tasks</h2>
              </div>
              <button
                className="add-task-btn"
                onClick={() => setShowInput(!showInput)}
              >
                + Add Task
              </button>
            </div>

            {showInput && (
              <div className="new-task-box">
  <input
    type="text"
    placeholder="What needs to be done?"
    value={newTask}
    onChange={(e) => setNewTask(e.target.value)}
  />

  <input
    type="datetime-local"
    value={dueDate}
    onChange={(e) => setDueDate(e.target.value)}
  />

  <button onClick={addTask}>Add</button>
</div>
            )}

            <div className="task-list">
              {filteredTasks.map(task => (
                <div className="task-item" key={task._id}>
                  <button
                    className={`task-check ${task.completed ? "checked" : ""}`}
                    onClick={() => toggleTask(task._id)}
                    aria-label="Toggle task completion"
                  >
                    {task.completed ? "✓" : ""}
                  </button>

                 {editingTask === task._id ? (
  <div className="task-info">
    <input
      type="text"
      value={editTitle}
      onChange={(e) => setEditTitle(e.target.value)}
      placeholder="Task title"
    />

    <select
      value={editCategory}
      onChange={(e) => setEditCategory(e.target.value)}
    >
      <option value="Personal">Personal</option>
      <option value="Work">Work</option>
      <option value="Development">Development</option>
      <option value="Study">Study</option>
      <option value="Design">Design</option>
      <option value="Planning">Planning</option>
    </select>

    <button type="button" onClick={saveEditedTask}>
      Save
    </button>

    <button
      type="button"
      onClick={() => setEditingTask(null)}
    >
      Cancel
    </button>
  </div>
) : (
  <div className="task-info">
    <h3 className={task.completed ? "task-done" : ""}>
      {task.title}
    </h3>
    <p>
  {task.category} ·{" "}
  {task.dueDate
    ? new Date(task.dueDate).toLocaleString()
    : "No due date"}
</p>
  </div>
)}

                  <span className={`task-status ${task.completed ? "status-done" : "status-pending"}`}>
                    {task.completed ? "Completed" : "In progress"}
                  </span>
                  <button
                   className="edit-task"
                   onClick={() => startEditing(task)}
                   aria-label="Edit task"
>
  ✎
                  </button>

                  <button
                    className="delete-task"
                    onClick={() => deleteTask(task._id)}
                    aria-label="Delete task"
                  >
                    ×
                  </button>
                </div>
              ))}

              {tasks.length === 0 && (
                <div className="empty-tasks">
                  <span>✦</span>
                  <h3>Nothing on your list yet</h3>
                  <p>Add your first task and make today count.</p>
                </div>
              )}
            </div>
          </div>

          <div className="progress-panel" id="progress">
            <span className="section-eyebrow">YOUR ACHIEVEMENTS</span>
            <h2>Daily Progress</h2>

            <div className="progress-circle" style={{
              "--progress": `${progress}%`
            }}>
              <div className="progress-inner">
                <strong>{progress}%</strong>
                <span>Completed</span>
              </div>
            </div>

            <p className="progress-message">
              {progress === 100
                ? "Amazing! All tasks completed."
                : "Keep going! You're making progress."}
            </p>

            <div className="progress-details">
              <div>
                <span className="legend-dot completed-dot"></span>
                Completed
                <strong>{completed}</strong>
              </div>
              <div>
                <span className="legend-dot pending-dot"></span>
                Remaining
                <strong>{tasks.length - completed}</strong>
              </div>
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          Made for focus. Built for progress. <span>✦</span> TaskFlow
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
