import db from "../config/db.js";

export const addSubmission = (req, res) => {
  const student_id = req.user.user_id;
  const { assign_id, submitted_file } = req.body;
  db.query(
    "INSERT INTO submissions (assign_id, student_id, submitted_file) VALUES (?,?,?)",
    [assign_id, student_id, submitted_file],
    (err, result) => {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ msg: "Submitted", submission_id: result.insertId });
    }
  );
};

export const getSubmissionsForAssignment = (req, res) => {
  const assignId = req.params.assignId;
  const q =
    "SELECT s.*, u.name as student_name FROM submissions s JOIN users u ON s.student_id = u.user_id WHERE s.assign_id = ?";
  db.query(q, [assignId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};
