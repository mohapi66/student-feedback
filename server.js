// backend/server.js

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "123456",        // Updated with your correct password
  database: "feedback_db"
});

// Connect to MySQL
db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL Database");
});

// Create feedback table if it doesn't exist
db.query(`
  CREATE TABLE IF NOT EXISTS feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    studentName VARCHAR(100) NOT NULL,
    courseCode VARCHAR(50) NOT NULL,
    comments TEXT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5)
  )
`, (err) => {
  if (err) {
    console.error("Error creating table:", err);
  } else {
    console.log("Feedback table ready");
  }
});

// API Routes

// POST: Add new feedback
app.post("/feedback", (req, res) => {
  const { studentName, courseCode, comments, rating } = req.body;

  // Basic validation
  if (!studentName || !courseCode || !comments || !rating) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Rating must be between 1 and 5" });
  }

  const sql = "INSERT INTO feedback (studentName, courseCode, comments, rating) VALUES (?, ?, ?, ?)";
  db.query(sql, [studentName, courseCode, comments, rating], (err, result) => {
    if (err) {
      console.error("Error inserting feedback:", err);
      return res.status(500).json({ error: "Failed to save feedback" });
    }
    res.json({ message: "Feedback added successfully!", id: result.insertId });
  });
});

// GET: Retrieve all feedback
app.get("/feedback", (req, res) => {
  const sql = "SELECT * FROM feedback ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching feedback:", err);
      return res.status(500).json({ error: "Failed to retrieve feedback" });
    }
    res.json(results);
  });
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});