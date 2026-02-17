import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8080/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingDesc, setEditingDesc] = useState("");

  // Load all todos
  const loadTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // Add new todo
  const addTodo = async () => {
    if (!title.trim()) return alert("Enter title");

    await axios.post(API, {
      title,
      description,
      completed: false,
    });

    setTitle("");
    setDescription("");
    loadTodos();
  };

  // Toggle completed status
  const toggleTodo = async (todo) => {
    await axios.put(`${API}/${todo.id}`, {
      ...todo,
      completed: !todo.completed,
    });
    loadTodos();
  };

  // Delete todo
  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    loadTodos();
  };

  // Start editing
  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingTitle(todo.title);
    setEditingDesc(todo.description || "");
  };

  // Save edited todo
  const saveEdit = async (todo) => {
    await axios.put(`${API}/${todo.id}`, {
      ...todo,
      title: editingTitle,
      description: editingDesc,
    });

    setEditingId(null);
    setEditingTitle("");
    setEditingDesc("");
    loadTodos();
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#4A90E2" }}>📋 My Todos</h1>

      {/* Add Todo Form */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: 30,
          background: "#f1f5f9",
          padding: 20,
          borderRadius: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        }}
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
            fontSize: 14,
          }}
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          style={{
            flex: 2,
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
            fontSize: 14,
          }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: "10px 20px",
            borderRadius: 8,
            border: "none",
            background: "#4A90E2",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <div style={{ display: "grid", gap: 15 }}>
        {todos.map((t) => (
          <div
            key={t.id}
            style={{
              padding: 20,
              borderRadius: 12,
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              background: t.completed ? "#d1fae5" : "#fff",
              transition: "all 0.3s",
              position: "relative",
            }}
          >
            {/* Checkbox */}
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTodo(t)}
              style={{ position: "absolute", top: 20, right: 20, transform: "scale(1.2)" }}
            />

            {/* Edit Mode */}
            {editingId === t.id ? (
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <input
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  style={{
                    flex: 1,
                    padding: 8,
                    borderRadius: 8,
                    border: "1px solid #ccc",
                  }}
                />
                <input
                  value={editingDesc}
                  onChange={(e) => setEditingDesc(e.target.value)}
                  style={{
                    flex: 2,
                    padding: 8,
                    borderRadius: 8,
                    border: "1px solid #ccc",
                  }}
                />
                <button
                  onClick={() => saveEdit(t)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 8,
                    border: "none",
                    background: "#4A90E2",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Save
                </button>
              </div>
            ) : (
              <>
                <h3
                  style={{
                    margin: 0,
                    textDecoration: t.completed ? "line-through" : "none",
                    color: t.completed ? "#16a34a" : "#111827",
                  }}
                >
                  {t.title}
                </h3>
                <p style={{ margin: "5px 0", color: "#555" }}>
                  {t.description || "No description"}
                </p>
                <p style={{ margin: 0, fontSize: 12, color: "#888" }}>
                  Status: {t.completed ? "✅ Completed" : "⏳ Not Completed"}
                </p>
                <p style={{ margin: 0, fontSize: 12, color: "#888" }}>
                  Created: {t.createdAt ? new Date(t.createdAt).toLocaleString() : "-"}
                </p>

                <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                  <button
                    onClick={() => startEdit(t)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      border: "1px solid #4A90E2",
                      background: "white",
                      color: "#4A90E2",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTodo(t.id)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      border: "1px solid #f87171",
                      background: "white",
                      color: "#f87171",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;