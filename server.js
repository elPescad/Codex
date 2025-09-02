// server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Serve frontend from "public" folder
app.use(express.static("Front-End"));

// Simple in-memory "database" (gets reset when server restarts)
let codex = [];

// Save a book
app.post("/codex", (req, res) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: "Content is required" });
  }
  codex.push({ id: codex.length + 1, content });
  res.json({ success: true, codex });
});

// Get all books
app.get("/codex", (req, res) => {
  res.json(codex);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
