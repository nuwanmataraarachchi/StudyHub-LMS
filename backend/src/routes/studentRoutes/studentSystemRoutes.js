// backend/src/routes/studentRoutes/studentSystemRoutes.js
const express = require('express');
const pool = require('../../config/db.config'); // adjust path if needed
const auth = require('../../middlewares/auth'); // auth middleware
const router = express.Router();

// ✅ This matches GET /api/students/get-students
router.get('/get-students', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students ORDER BY id ASC');
    res.json(result.rows);
    console.log(result.rows);
  } catch (err) {
    console.error('Error fetching students:', err);
    res.status(500).send('Error fetching students');
  }
});


// POST /api/courses
router.post("/add-course", auth, async (req, res) => {
  const userId = req.user.id; // From JWT token
  const {
    title,
    description,
    subject,
    chapters,
    price,
    status,
    created_at,
  } = req.body;

  // Build dynamic column/value arrays
  const columns = ["user_id"];
  const values = [userId];
  const placeholders = ["$1"];
  let idx = 2; // start from $2 because $1 is user_id

  if (title) {
    columns.push("title");
    values.push(title);
    placeholders.push(`$${idx++}`);
  }
  if (description) {
    columns.push("description");
    values.push(description);
    placeholders.push(`$${idx++}`);
  }
  if (subject) {
    columns.push("subject");
    values.push(subject);
    placeholders.push(`$${idx++}`);
  }
  if (chapters) {
    columns.push("chapters");
    values.push(JSON.stringify(chapters));
    placeholders.push(`$${idx++}`);
  }
  if (price) {
    columns.push("price");
    values.push(price);
    placeholders.push(`$${idx++}`);
  }
  if (status) {
    columns.push("status");
    values.push(status);
    placeholders.push(`$${idx++}`);
  }
  if (created_at) {
    columns.push("created_at");
    values.push(created_at);
    placeholders.push(`$${idx++}`);
  }

  const query = `
    INSERT INTO courses (${columns.join(", ")})
    VALUES (${placeholders.join(", ")})
    RETURNING *;
  `;

  try {
    const result = await pool.query(query, values);
    res.status(201).json({
      message: "Course added successfully",
      course: result.rows[0],
    });
  } catch (err) {
    console.error("Course insertion error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/admin/get-active-courses
router.get("/get-active-courses", auth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM courses WHERE status = 'active' ORDER BY id ASC`
    );

    // Safely parse chapters
    const courses = result.rows.map((course) => {
      let chapters = [];
      if (course.chapters) {
        if (typeof course.chapters === "string") {
          try {
            chapters = JSON.parse(course.chapters);
          } catch (err) {
            console.warn(`Failed to parse chapters for course ID ${course.id}:`, err);
            chapters = [];
          }
        } else if (Array.isArray(course.chapters)) {
          chapters = course.chapters; // already an array
        }
      }
      return { ...course, chapters };
    });

    res.status(200).json({ success: true, courses });
  } catch (err) {
    console.error("Error fetching active courses:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});



// POST /api/students/contact-admin
router.post("/contact-admin", async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: "All fields are required." });
  }

  try {
    const query = `
      INSERT INTO contact_messages (name, email, subject, message, status)
      VALUES ($1, $2, $3, $4, 'unread')
      RETURNING *;
    `;
    const values = [name, email, subject, message];

    const result = await pool.query(query, values);

    res.status(201).json({
      success: true,
      message: "Contact message sent successfully!",
      data: result.rows[0],
    });
  } catch (err) {
    console.error("Error saving contact message:", err);
    res.status(500).json({ success: false, message: "Server error. Please try again later." });
  }
});



module.exports = router;
