import db from "../config/db.js";

export const addAssignment = (req, res) => {
  const { course_id, title, description, due_date } = req.body;
  db.query(
    "INSERT INTO assignments (course_id,title,description,due_date) VALUES (?,?,?,?)",
    [course_id, title, description, due_date],
    (err, result) => {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ msg: "Assignment added", assign_id: result.insertId });
    }
  );
};

export const getAssignmentsByCourse = (req, res) => {
  const courseId = req.params.courseId;
  db.query(
    "SELECT * FROM assignments WHERE course_id = ?",
    [courseId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
};
