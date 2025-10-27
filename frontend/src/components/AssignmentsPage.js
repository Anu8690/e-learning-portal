import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";

export default function AssignmentsPage() {
  const { id } = useParams(); // course id
  const { user } = useContext(AuthContext);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    api
      .get(`/assignments/course/${id}`)
      .then((r) => setAssignments(r.data))
      .catch(() => {});
  }, [id]);

  return (
    <div>
      <h2>Assignments</h2>
      {assignments.length === 0 && <p>No assignments yet.</p>}
      <div style={{ display: "grid", gap: 12 }}>
        {assignments.map((a) => (
          <div key={a.assign_id} className="card">
            <h4>{a.title}</h4>
            <p>{a.description}</p>
            <small>Due: {a.due_date || "N/A"}</small>
            <br />
            <Link to={`/assignment/${a.assign_id}`}>Open</Link>
          </div>
        ))}
      </div>

      {user && (user.role === "teacher" || user.role === "admin") && (
        <AddAssignment
          courseId={id}
          onAdded={() =>
            api
              .get(`/assignments/course/${id}`)
              .then((r) => setAssignments(r.data))
          }
        />
      )}
    </div>
  );
}

function AddAssignment({ courseId, onAdded }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [due, setDue] = useState("");

  const submit = async () => {
    try {
      await api.post("/assignments", {
        course_id: Number(courseId),
        title,
        description: desc,
        due_date: due,
      });
      alert("Assignment created");
      setTitle("");
      setDesc("");
      setDue("");
      onAdded();
    } catch (e) {
      alert(e.response?.data?.error || "Failed");
    }
  };

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h4>Create Assignment</h4>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Due date (YYYY-MM-DD)"
        value={due}
        onChange={(e) => setDue(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        style={{ height: 80 }}
      />
      <button onClick={submit}>Create</button>
    </div>
  );
}
