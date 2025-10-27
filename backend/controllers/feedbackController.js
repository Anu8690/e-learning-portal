import db from "../config/db.js";

export const addOrUpdateFeedback = (req, res) => {
  const student_id = req.user.user_id;
  const { course_id, rating, comment } = req.body;
  db.query(
    "SELECT 1 FROM feedback WHERE student_id=? AND course_id=?",
    [student_id, course_id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      if (rows.length) {
        db.query(
          "UPDATE feedback SET rating=?, comment=?, created_at=NOW() WHERE student_id=? AND course_id=?",
          [rating, comment, student_id, course_id],
          (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ msg: "Feedback updated" });
          }
        );
      } else {
        db.query(
          "INSERT INTO feedback (student_id, course_id, rating, comment) VALUES (?,?,?,?)",
          [student_id, course_id, rating, comment],
          (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ msg: "Feedback added", feedback_id: result.insertId });
          }
        );
      }
    }
  );
};

export const getFeedbackForCourse = (req, res) => {
  const courseId = req.params.courseId;
  db.query(
    "SELECT f.*, u.name as student_name FROM feedback f JOIN users u ON f.student_id = u.user_id WHERE f.course_id = ?",
    [courseId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
};
