import React, { useContext, useEffect, useState } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router-dom";

export default function MyCourses() {
  const { user } = useContext(AuthContext);
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    if (!user) return;
    // fetch all courses and filter by enrollments
    api.get("/enrollments/course/0").catch(() => {}); // noop to avoid linter
    api
      .get("/courses")
      .then((res) => setCourses(res.data))
      .catch(() => {});
    // since there's no API to list my enrollments, we'll query enrollments for each course (simple approach)
    api.get("/courses").then((res) => {
      const cs = res.data;
      setCourses(cs);
      // fetch enrollments for each course and filter by student
      Promise.all(
        cs.map((c) =>
          api
            .get(`/enrollments/course/${c.course_id}`)
            .then((r) => ({ course: c, enrolls: r.data }))
            .catch(() => null)
        )
      ).then((arr) => {
        const my = arr
          .filter(
            (a) => a && a.enrolls.some((e) => e.student_id === user.user_id)
          )
          .map((a) => a.course);
        setEnrollments(my);
      });
    });
  }, [user]);

  async function handleEnroll(course_id) {
    try {
      await api.post("/enrollments", { course_id });
      alert("Enrolled");
      // refresh
      const res = await api.get(`/enrollments/course/${course_id}`);
      if (res.data.some((e) => e.student_id === user.user_id)) {
        setEnrollments((prev) => [
          ...prev,
          courses.find((c) => c.course_id === course_id),
        ]);
      }
    } catch (e) {
      alert(e.response?.data?.error || "Enrollment failed");
    }
  }

  return (
    <div>
      <h2>My Courses</h2>

      <div style={{ display: "grid", gap: 12 }}>
        {enrollments.length ? (
          enrollments.map((c) => (
            <div className="card" key={c.course_id}>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <Link to={`/course/${c.course_id}`}>Open Course</Link>
            </div>
          ))
        ) : (
          <p>No enrolled courses yet.</p>
        )}
      </div>

      <hr style={{ margin: "16px 0" }} />

      <h3>All Courses</h3>
      <div style={{ display: "grid", gap: 12 }}>
        {courses.map((c) => (
          <div key={c.course_id} className="card">
            <h4>{c.title}</h4>
            <p>{c.description}</p>
            <small>Teacher: {c.teacher_name}</small>
            <br />
            {enrollments.some((ec) => ec.course_id === c.course_id) ? (
              <span>Enrolled</span>
            ) : (
              <button onClick={() => handleEnroll(c.course_id)}>Enroll</button>
            )}
            <Link to={`/course/${c.course_id}`} style={{ marginLeft: 8 }}>
              Course
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
