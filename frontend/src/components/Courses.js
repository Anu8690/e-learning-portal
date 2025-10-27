import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [cat, setCat] = useState("");

  useEffect(() => {
    api
      .get("/courses")
      .then((res) => setCourses(res.data))
      .catch(() => {});
  }, []);

  const createCourse = async () => {
    try {
      await api.post("/courses", { title, description: desc, category: cat });
      alert("Course created (if you are teacher)");
      const res = await api.get("/courses");
      setCourses(res.data);
      setTitle("");
      setDesc("");
      setCat("");
    } catch (e) {
      alert(e.response?.data?.error || "Create failed");
    }
  };

  return (
    <div>
      <h2>Courses</h2>
      <div style={{ display: "grid", gap: 12 }}>
        {courses.map((c) => (
          <div key={c.course_id} className="card">
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <small>Teacher: {c.teacher_name}</small>
            <br />
            <Link to={`/lessons/${c.course_id}`}>View lessons</Link>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }} className="card">
        <h3>Create Course (teachers)</h3>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Category"
          value={cat}
          onChange={(e) => setCat(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          style={{ height: 80 }}
        />
        <button onClick={createCourse}>Create</button>
      </div>
    </div>
  );
}
