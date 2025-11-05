// Import Express and CORS middleware
const express = require("express");
const cors = require("cors");

// Create app
const app = express();

// Use Render's PORT or default to 5000
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Parse JSON
app.use(express.json());

// In-memory todos
let todos = [{ id: 1, text: "Learn WS-3", done: false }];

// Test route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Express API" });
});

// GET all todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// POST new todo
app.post("/api/todos", (req, res) => {
  const id = todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
  const todo = { id, text: String(req.body.text || ""), done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// Start server
app.listen(PORT, () => {
  console.log("API on http://localhost:" + PORT);
});
