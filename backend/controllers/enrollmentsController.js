import db from "../config/db.js";

export const enrollStudent = (req, res) => {
  const student_id = req.user.user_id;
  const { course_id } = req.body;
  db.query(
    "SELECT 1 FROM enrollments WHERE student_id=? AND course_id=?",
    [student_id, course_id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      if (rows.length)
        return res.status(400).json({ error: "Already enrolled" });
      db.query(
        "INSERT INTO enrollments (student_id, course_id) VALUES (?,?)",
        [student_id, course_id],
        (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ msg: "Enrolled", enroll_id: result.insertId });
        }
      );
    }
  );
};

export const getEnrollmentsForCourse = (req, res) => {
  const courseId = req.params.courseId;
  const q =
    "SELECT e.*, u.name as student_name FROM enrollments e JOIN users u ON e.student_id = u.user_id WHERE e.course_id = ?";
  db.query(q, [courseId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};
