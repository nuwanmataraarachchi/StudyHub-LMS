// backend/src/routes/studentRoutes/studentSystemRoutes.js
const express = require('express');
const pool = require('../../config/db.config'); // adjust path if needed
const auth = require('../../middlewares/auth'); // auth middleware
const router = express.Router();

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



/// patch /api/courses/:id
router.patch("/update-course-chapters/:id", auth, async (req, res) => {
  const courseId = req.params.id;
  const { chapters } = req.body;

  try {
    // Convert chapters array/object to valid JSON string
    const chaptersJson = JSON.stringify(chapters);

    await pool.query(
      "UPDATE courses SET chapters = $1 WHERE id = $2",
      [chaptersJson, courseId] // must be string for JSON column
    );

    res.json({ success: true, chapters });
  } catch (err) {
    console.error("Failed to update chapters:", err);
    res.status(500).json({ message: "Failed to update chapters" });
  }
});



// get courses


router.get("/get-courses", auth, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM courses ORDER BY id ASC");

    const courses = result.rows.map((course) => ({
      ...course,
      chapters: course.chapters || [], // just use the object directly
    }));

    res.json({ success: true, courses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch courses" });
  }
});



// // DELETE: delete a course by ID
router.delete("/delete-course/:id", auth, async (req, res) => {
  const courseId = req.params.id;

  try {
    const result = await pool.query(
      "DELETE FROM courses WHERE id = $1 RETURNING *",
      [courseId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    res.json({ success: true, message: "Course deleted successfully", course: result.rows[0] });
  } catch (err) {
    console.error("Failed to delete course:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});



// PATCH /api/admin/toggle-course-status/:id
router.patch("/toggle-course-status/:id", auth, async (req, res) => {
  const courseId = req.params.id;

  try {
    // Fetch current status
    const result = await pool.query("SELECT status FROM courses WHERE id = $1", [courseId]);
    if (result.rowCount === 0) return res.status(404).json({ success: false, message: "Course not found" });

    const currentStatus = result.rows[0].status;
    const newStatus = currentStatus === "active" ? "inactive" : "active";

    await pool.query("UPDATE courses SET status = $1 WHERE id = $2", [newStatus, courseId]);

    res.json({ success: true, status: newStatus });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to toggle course status" });
  }
});




// GET: Fetch all students (users where is_admin = false)
router.get('/student-list', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email FROM users WHERE is_admin = false ORDER BY id ASC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching students:', err);
    res.status(500).json({ error: 'Failed to fetch student list' });
  }
});




// ✅ Get unread message count
router.get("/msg-count", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT COUNT(*) AS count FROM contact_messages WHERE status = $1",
      ["unread"]
    );
    res.json({ count: parseInt(rows[0].count, 10) });
  } catch (error) {
    console.error("Error fetching msg count:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ Get all notifications (latest first)
router.get("/notifications", async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, name, email, subject, message, status, created_at
       FROM contact_messages
       ORDER BY created_at DESC`
    );
    res.json({ notifications: rows });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});





// ✅ Route 3: Reset unread count (mark all unread as read)
router.post("/msg-count-reset", async (req, res) => {
  try {
    await pool.query(
      "UPDATE contact_messages SET status = 'read' WHERE status = 'unread'"
    );
    res.json({ success: true, message: "All unread messages marked as read" });
  } catch (error) {
    console.error("Error resetting msg count:", error);
    res.status(500).json({ error: "Failed to reset message count" });
  }
});




// Add or update enrollment
router.post("/enroll", auth, async (req, res) => {
  const { id, course_id } = req.body; // student_id removed
  const student_id = req.user.id; // get student id from token

  if (!course_id) {
    return res.status(400).json({ message: "course_id is required" });
  }

  try {
    // Optional: Check if course exists
    const courseCheck = await pool.query(
      "SELECT id FROM courses WHERE id = $1",
      [course_id]
    );
    if (courseCheck.rows.length === 0) {
      return res.status(400).json({ message: `Course with id ${course_id} does not exist.` });
    }

    if (id) {
      // Update existing enrollment
      const updateQuery = `
        UPDATE enrollments
        SET course_id = $1
        WHERE id = $2 AND student_id = $3
        RETURNING *;
      `;
      const result = await pool.query(updateQuery, [course_id, id, student_id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Enrollment not found or not yours" });
      }

      return res.json({ message: "Enrollment updated", enrollment: result.rows[0] });
    } else {
      // Insert new enrollment
      const insertQuery = `
        INSERT INTO enrollments (course_id, student_id)
        VALUES ($1, $2)
        RETURNING *;
      `;
      const result = await pool.query(insertQuery, [course_id, student_id]);
      return res.status(201).json({ message: "Enrollment added", enrollment: result.rows[0] });
    }
  } catch (err) {
    console.error("Error updating enrollment:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});


// Fetch all enrollments with course and student info
router.get("/enrollments", auth, async (req, res) => {
  try {
    if (!req.user.is_admin) {
      return res.status(403).json({ message: "Access denied" });
    }

    const query = `
      SELECT 
        e.id AS enrollment_id,
        u.id AS student_id,
        u.name AS student_name,
        u.email AS student_email,
        c.id AS course_id,
        c.title AS course_title
      FROM enrollments e
      JOIN users u ON e.student_id = u.id
      JOIN courses c ON e.course_id = c.id
      ORDER BY e.id DESC;
    `;

    const result = await pool.query(query);
    res.json({ success: true, enrollments: result.rows });
  } catch (err) {
    console.error("Error fetching enrollments:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});




module.exports = router;
