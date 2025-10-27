import db from "../config/db.js";

export const addAnnouncement = (req, res) => {
  const { course_id, title, message } = req.body;
  db.query(
    "INSERT INTO announcements (course_id, title, message) VALUES (?,?,?)",
    [course_id, title, message],
    (err, result) => {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ msg: "Announcement added", announce_id: result.insertId });
    }
  );
};

export const getAnnouncementsForCourse = (req, res) => {
  const courseId = req.params.courseId;
  db.query(
    "SELECT * FROM announcements WHERE course_id = ? ORDER BY created_at DESC",
    [courseId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
};
