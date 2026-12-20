import { useState, useEffect } from "react";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [tasks, setTasks] = useState(() => {
    const s = localStorage.getItem("taskflow-final");
    return s ? JSON.parse(s) : [
      { id: 1, title: "Complete React Project", status: "Pending", priority: "High" },
      { id: 2, title: "Study for Mid", status: "Completed", priority: "Medium" },
      { id: 3, title: "Design Portfolio", status: "Pending", priority: "Low" },
      { id: 4, title: "Read a Book", status: "Completed", priority: "Low" },
    ];
  });
  const [deleted, setDeleted] = useState(0);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Pending");
  const [priority, setPriority] = useState("High");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [editId, setEditId] = useState(null);

  useEffect(() => { localStorage.setItem("taskflow-final", JSON.stringify(tasks)); }, [tasks]);

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "Pending").length;

  const saveTask = () => {
    if (!title.trim()) return alert("Task title likho!");
    if (editId) {
      setTasks(tasks.map(t => t.id === editId ? { ...t, title, status, priority } : t));
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), title, status, priority }]);
    }
    setTitle(""); setStatus("Pending"); setPriority("High");
    setPage("dashboard");
  };

  const startEdit = (t) => {
    setTitle(t.title); setStatus(t.status); setPriority(t.priority); setEditId(t.id); setPage("add");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    setDeleted(deleted + 1);
  };

  const toggleStatus = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === "Completed" ? "Pending" : "Completed" } : t));
  };

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || t.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const sidebarBtn = (name, label, icon) => (
    <div onClick={() => setPage(name)} style={{ padding: "12px 15px", borderRadius: "10px", cursor: "pointer", marginBottom: "8px", background: page === name ? "#7c3aed" : "transparent", color: "white", fontWeight: page === name ? "bold" : "400", display: "flex", gap: "10px" }}>
      <span>{icon}</span> {label}
    </div>
  );

  const statCard = (label, value, color, icon) => (
    <div style={{ flex: 1, background: "white", padding: "15px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", display: "flex", alignItems: "center", gap: "12px" }}>
      <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>{icon}</div>
      <div><div style={{ fontSize: "12px", color: "#888" }}>{label}</div><div style={{ fontSize: "20px", fontWeight: "bold" }}>{value}</div></div>
    </div>
  );

  const tasksTable = (
    <div style={{ background: "white", borderRadius: "12px", padding: "18px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "10px" }}>
        <h3 style={{ margin: 0 }}>Your Tasks</h3>
        <div style={{ display: "flex", gap: "8px" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search tasks..." style={{ padding: "8px 10px", borderRadius: "8px", border: "1px solid #ddd", outline: "none" }} />
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ddd" }}>
            <option>All</option><option>Pending</option><option>Completed</option>
          </select>
          <button onClick={() => setPage("add")} style={{ background: "#7c3aed", color: "white", border: "none", padding: "8px 14px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>+ Add Task</button>
        </div>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
        <thead><tr style={{ color: "#888", textAlign: "left", borderBottom: "1px solid #eee" }}><th style={{ padding: "10px" }}>#</th><th>Task Title</th><th>Status</th><th>Priority</th><th>Actions</th></tr></thead>
        <tbody>
          {filtered.map((t, i) => (
            <tr key={t.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
              <td style={{ padding: "10px" }}>{i + 1}</td>
              <td style={{ fontWeight: "600", textDecoration: t.status === "Completed" ? "line-through" : "none" }}>{t.title}</td>
              <td><span onClick={() => toggleStatus(t.id)} title="Click to change" style={{ background: t.status === "Completed" ? "#dcfce7" : "#fef9c3", color: t.status === "Completed" ? "#16a34a" : "#ca8a04", padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold", cursor: "pointer" }}>{t.status}</span></td>
              <td><span style={{ background: t.priority === "High" ? "#fee2e2" : t.priority === "Medium" ? "#fef9c3" : "#dcfce7", color: t.priority === "High" ? "#dc2626" : t.priority === "Medium" ? "#ca8a04" : "#16a34a", padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>{t.priority}</span></td>
              <td>
                <button onClick={() => startEdit(t)} style={{ background: "#dbeafe", border: "none", padding: "6px 8px", borderRadius: "6px", cursor: "pointer", marginRight: "5px" }}>✏️</button>
                <button onClick={() => toggleStatus(t.id)} style={{ background: "#dcfce7", border: "none", padding: "6px 8px", borderRadius: "6px", cursor: "pointer", marginRight: "5px" }}>✅</button>
                <button onClick={() => deleteTask(t.id)} style={{ background: "#fee2e2", border: "none", padding: "6px 8px", borderRadius: "6px", cursor: "pointer" }}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <p style={{ textAlign: "center", color: "#999" }}>Koi task nahi mila.</p>}
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "sans-serif", background: "#f1f5f9" }}>
      {/* SIDEBAR */}
      <div style={{ width: "230px", background: "#0f172a", color: "white", padding: "20px", flexShrink: 0 }}>
        <h2 style={{ margin: "0 0 25px", fontSize: "20px" }}>📋 TaskFlow</h2>
        {sidebarBtn("dashboard", "Dashboard", "📊")}
        {sidebarBtn("add", "Add Task", "➕")}
        {sidebarBtn("tasks", "My Tasks", "✅")}
        {sidebarBtn("about", "About", "ℹ️")}
        {sidebarBtn("contact", "Contact", "📞")}
        <div style={{ marginTop: "60px", display: "flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.08)", padding: "10px", borderRadius: "10px" }}>
          <div style={{ width: "35px", height: "35px", borderRadius: "50%", background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center" }}>👩</div>
          <div><div style={{ fontSize: "13px", fontWeight: "bold" }}>Sana</div><div style={{ fontSize: "11px", color: "#aaa" }}>Student</div></div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "25px" }}>
        {page === "dashboard" && (
          <div>
            <div style={{ background: "linear-gradient(90deg,#7c3aed,#a78bfa)", color: "white", borderRadius: "15px", padding: "22px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div><h2 style={{ margin: "0 0 5px" }}>Stay Productive!</h2><p style={{ margin: 0, opacity: 0.9, fontSize: "14px" }}>Organize your tasks and get more done.</p><button onClick={() => setPage("add")} style={{ marginTop: "12px", background: "white", color: "#7c3aed", border: "none", padding: "8px 15px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>+ Add New Task</button></div>
              <div style={{ fontSize: "55px" }}>📋⏰</div>
            </div>
            <div style={{ display: "flex", gap: "15px", marginBottom: "20px", flexWrap: "wrap" }}>
              {statCard("Total Tasks", total, "#e0e7ff", "📝")}
              {statCard("Completed", completed, "#dcfce7", "✅")}
              {statCard("Pending", pending, "#fef9c3", "⏳")}
              {statCard("Deleted", deleted, "#fee2e2", "🗑️")}
            </div>
            {tasksTable}
          </div>
        )}

        {page === "tasks" && (<div><h2>My Tasks</h2><p style={{ color: "#666" }}>Sab tasks yahan hain. Search aur filter bhi kaam karega.</p>{tasksTable}</div>)}

        {page === "add" && (
          <div style={{ background: "white", padding: "25px", borderRadius: "15px", maxWidth: "550px" }}>
            <h2>{editId ? "✏️ Edit Task" : "➕ Add Task"}</h2>
            <label>Task Title</label><br />
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Complete React Project" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ddd", margin: "8px 0 15px", boxSizing: "border-box" }} /><br />
            <label>Status</label><br />
            <select value={status} onChange={e => setStatus(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ddd", margin: "8px 0 15px" }}><option>Pending</option><option>Completed</option></select><br />
            <label>Priority</label><br />
            <select value={priority} onChange={e => setPriority(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ddd", margin: "8px 0 20px" }}><option>High</option><option>Medium</option><option>Low</option></select><br />
            <button onClick={saveTask} style={{ background: "#7c3aed", color: "white", border: "none", padding: "12px 25px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" }}>{editId ? "Update Task" : "Save Task"}</button>
            <button onClick={() => setPage("dashboard")} style={{ marginLeft: "10px", background: "#eee", border: "none", padding: "12px 20px", borderRadius: "10px", cursor: "pointer" }}>Cancel</button>
          </div>
        )}

        {page === "about" && (
          <div style={{ background: "white", padding: "25px", borderRadius: "15px", maxWidth: "600px" }}>
            <h2>About TaskFlow</h2>
            <p style={{ color: "#555", lineHeight: "1.7" }}>TaskFlow ek Task Management System hai jo React JS me banaya gaya hai. Isme aap apne daily tasks ko add, edit, delete aur complete kar sakte hain. Dashboard pe total, completed aur pending tasks ka count live update hota hai. Saara data browser ke localStorage me save hota hai.</p>
            <p><b>Features:</b> Dashboard, Add / Edit / Delete Task, Status Pending / Completed, Priority High / Medium / Low, Search & Filter</p>
            <p><b>Made with:</b> React JS, useState, useEffect, localStorage</p>
          </div>
        )}

        {page === "contact" && (
          <div style={{ background: "white", padding: "25px", borderRadius: "15px", maxWidth: "550px" }}>
            <h2>Contact Us</h2>
            <p style={{ color: "#666" }}>Koi sawal ho to message karein.</p>
            <input placeholder="Your Name" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ddd", marginBottom: "12px", boxSizing: "border-box" }} />
            <input placeholder="Your Email" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ddd", marginBottom: "12px", boxSizing: "border-box" }} />
            <textarea placeholder="Your Message" rows="4" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ddd", marginBottom: "15px", boxSizing: "border-box" }}></textarea>
            <button onClick={() => alert("Message sent! Thank you.")} style={{ background: "#7c3aed", color: "white", border: "none", padding: "12px 25px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" }}>Send Message</button>
          </div>
        )}

        <p style={{ textAlign: "center", color: "#999", fontSize: "12px", marginTop: "20px" }}>© 2026 TaskFlow. All rights reserved. &nbsp; Privacy &nbsp; Terms &nbsp; Contact</p>
      </div>
    </div>
  );
}