import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:8080/todos"; // update your backend URL

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const loadTodos = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTodos(data);//console.log(data);
    } catch (error) {//setname(data);
      console.error("Error loading todos:", error);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();

    const newTodo = {
      title,
      description,
      done: false,
    };

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTodo),
      });

      setTitle("");
      setDescription("");
      loadTodos();
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
  };

  const updateTodo = async (id) => {
    const updatedTodo = {
      title: editTitle,
      description: editDescription,
      done: false,
    };

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTodo),
      });

      setEditId(null);
      loadTodos();
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      loadTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };


  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "500px",
        margin: "20px auto",
        border: "1px solid #ddd",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Todo App</h2>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          type="text"
          placeholder="Enter Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "5px",
            backgroundColor: "skyblue",
            color: "white",
            border: "none",
          }}
        >
          Add Todo
        </button>
      </form>

      <ul style={{ marginTop: "20px", padding: 0, listStyle: "none" }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              background: "#fff",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          >
            {editId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  style={{ width: "100%", marginBottom: "5px" }}
                />
                <input
                  type="text"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  style={{ width: "100%", marginBottom: "5px" }}
                />

                <button
                  onClick={() => updateTodo(todo.id)}
                  style={{
                    background: "green",
                    color: "white",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    border: "none",
                    marginRight: "10px",
                  }}
                >
                  Save
                </button>

                <button
                  onClick={() => setEditId(null)}
                  style={{
                    background: "gray",
                    color: "white",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    border: "none",
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <strong>{todo.title}</strong>
                <br />
                <small>{todo.description}</small>

                <div style={{ marginTop: "10px" }}>
                  <button
                    onClick={() => startEdit(todo)}
                    style={{
                      background: "#ffa500",
                      color: "white",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      marginRight: "10px",
                      border: "none",
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    style={{
                      background: "red",
                      color: "white",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      border: "none",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
