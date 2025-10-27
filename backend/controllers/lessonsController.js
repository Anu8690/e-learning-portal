import db from "../config/db.js";

export const addLesson = (req, res) => {
  const { course_id, title, content, video_url } = req.body;
  const q =
    "INSERT INTO lessons (course_id,title,content,video_url) VALUES (?,?,?,?)";
  db.query(q, [course_id, title, content, video_url], (err, result) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ msg: "Lesson added", lesson_id: result.insertId });
  });
};

export const getLessonsByCourse = (req, res) => {
  const courseId = req.params.courseId;
  db.query(
    "SELECT * FROM lessons WHERE course_id = ?",
    [courseId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
};
