import db from "../config/db.js";

export const createCourse = (req, res) => {
  const { title, description, category } = req.body;
  const teacher_id = req.user.user_id;
  const q =
    "INSERT INTO courses (teacher_id,title,description,category) VALUES (?,?,?,?)";
  db.query(q, [teacher_id, title, description, category], (err, result) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ msg: "Course created", course_id: result.insertId });
  });
};

export const getCourses = (req, res) => {
  const q =
    "SELECT c.*, u.name as teacher_name FROM courses c JOIN users u ON c.teacher_id = u.user_id";
  db.query(q, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

export const getCourseById = (req, res) => {
  const id = req.params.id;
  const q = "SELECT * FROM courses WHERE course_id = ?";
  db.query(q, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "Course not found" });
    res.json(results[0]);
  });
};

export const deleteCourse = (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM courses WHERE course_id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ msg: "Deleted" });
  });
};
