import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    api
      .get(`/courses/${id}`)
      .then((r) => setCourse(r.data))
      .catch(() => {});
    api
      .get(`/announcements/course/${id}`)
      .then((r) => setAnnouncements(r.data))
      .catch(() => {});
    api
      .get(`/assignments/course/${id}`)
      .then((r) => setAssignments(r.data))
      .catch(() => {});
    api
      .get(`/lessons/course/${id}`)
      .then((r) => setLessons(r.data))
      .catch(() => {});
  }, [id]);

  if (!course) return <div>Loading...</div>;

  return (
    <div>
      <h2>{course.title}</h2>
      <p>{course.description}</p>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}
      >
        <div>
          <section className="card">
            <h3>Lessons</h3>
            {lessons.map((l) => (
              <div key={l.lesson_id} style={{ marginBottom: 8 }}>
                <strong>{l.title}</strong>
                <p style={{ margin: 4 }}>
                  {l.content?.slice(0, 180)}
                  {l.content && l.content.length > 180 ? "..." : ""}
                </p>
              </div>
            ))}
          </section>

          <section className="card">
            <h3>Assignments</h3>
            {assignments.map((a) => (
              <div key={a.assign_id} style={{ marginBottom: 8 }}>
                <strong>{a.title}</strong> — due: {a.due_date || "N/A"} <br />
                <Link to={`/assignment/${a.assign_id}`}>Open</Link>
              </div>
            ))}
          </section>
        </div>

        <aside>
          <section className="card">
            <h3>Announcements</h3>
            {announcements.map((an) => (
              <div key={an.announce_id} style={{ marginBottom: 8 }}>
                <strong>{an.title}</strong>
                <p style={{ margin: 4 }}>{an.message}</p>
                <small>{new Date(an.created_at).toLocaleString()}</small>
              </div>
            ))}
            <div style={{ marginTop: 8 }}>
              <Link to={`/announcements/${id}`}>Open all</Link>
            </div>
          </section>

          <section className="card" style={{ marginTop: 12 }}>
            <h3>Course Actions</h3>
            <Link to={`/assignments/${id}`}>All assignments</Link>
            <br />
            <Link to={`/announcements/${id}`}>Announcements</Link>
            <br />
            <Link to={`/feedback/${id}`}>Feedback</Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
