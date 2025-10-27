import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function SubmissionsPage() {
  const { id } = useParams(); // assignment id
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    api
      .get(`/submissions/assignment/${id}`)
      .then((r) => setSubs(r.data))
      .catch(() => {});
  }, [id]);

  const grade = async (submission_id, value) => {
    try {
      // backend has no grade endpoint; reuse update via submissions table directly (we'll call submissions endpoint not implemented).
      // For now simulate by patching via /submissions - but since backend doesn't provide update, we'll call raw query via new endpoint later.
      // Here we attempt a quick update using existing backend: not available — so we display instructions.
      alert(
        "Teacher grading requires a backend grade endpoint. I can add it if you want. For now, store grade via DB client."
      );
    } catch (e) {
      alert("Failed to grade");
    }
  };

  return (
    <div>
      <h2>Submissions for Assignment {id}</h2>
      {subs.map((s) => (
        <div key={s.submission_id} className="card">
          <strong>{s.student_name}</strong> —{" "}
          {new Date(s.submitted_at).toLocaleString()}
          <div>File: {s.submitted_file}</div>
          <div>Grade: {s.grade ?? "Not graded"}</div>
          <div style={{ marginTop: 8 }}>
            <input placeholder="Enter grade" id={`grade-${s.submission_id}`} />
            <button
              onClick={() =>
                grade(
                  s.submission_id,
                  document.getElementById(`grade-${s.submission_id}`).value
                )
              }
            >
              Save Grade
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
