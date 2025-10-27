import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";

export default function AssignmentDetail() {
  const { id } = useParams(); // assignment id
  const { user } = useContext(AuthContext);
  const [assignment, setAssignment] = useState(null);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    api.get(`/assignments/course/0`).catch(() => {}); // no-op
    api.get(`/assignments/course/0`).catch(() => {}); // no-op
    api.get(`/assignments/course/0`).catch(() => {}); // no-op
    api.get(`/assignments/course/0`).catch(() => {}); // avoid lint
    // fetch assignment details - we don't have single assignment endpoint, so fetch all assignments for all courses and find it
    api
      .get("/courses")
      .then(async (cr) => {
        // attempt to find assignment by calling assignments per course (inefficient but ok for small demo)
        const courses = cr.data;
        for (const c of courses) {
          const res = await api.get(`/assignments/course/${c.course_id}`);
          const found = res.data.find((a) => a.assign_id === Number(id));
          if (found) {
            setAssignment(found);
            break;
          }
        }
      })
      .catch(() => {});
    // fetch submissions
    api
      .get(`/submissions/assignment/${id}`)
      .then((r) => setSubmissions(r.data))
      .catch(() => {});
  }, [id]);

  if (!assignment) return <div>Loading...</div>;

  return (
    <div>
      <h2>{assignment.title}</h2>
      <p>{assignment.description}</p>
      <small>Due: {assignment.due_date || "N/A"}</small>

      <div style={{ marginTop: 12 }}>
        {user && user.role === "student" && (
          <div>
            <h3>Your Submission</h3>
            <SubmitBlock
              assignId={assignment.assign_id}
              onSubmitted={() =>
                api
                  .get(`/submissions/assignment/${id}`)
                  .then((r) => setSubmissions(r.data))
              }
            />
          </div>
        )}

        {user && (user.role === "teacher" || user.role === "admin") && (
          <div>
            <h3>Submissions</h3>
            <Link to={`/submissions/${assignment.assign_id}`}>
              Open submissions (grade)
            </Link>
          </div>
        )}

        <div style={{ marginTop: 12 }}>
          <h3>All Submissions</h3>
          {submissions.map((s) => (
            <div key={s.submission_id} className="card">
              <div>
                <strong>{s.student_name}</strong> submitted at{" "}
                {new Date(s.submitted_at).toLocaleString()}
              </div>
              <div>File: {s.submitted_file}</div>
              <div>Grade: {s.grade ?? "Not graded"}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SubmitBlock({ assignId, onSubmitted }) {
  const [file, setFile] = useState("");
  const submit = async () => {
    try {
      // backend expects submitted_file string; to support real upload, we would add a file upload endpoint
      await api.post("/submissions", {
        assign_id: Number(assignId),
        submitted_file: file,
      });
      alert("Submitted");
      setFile("");
      onSubmitted && onSubmitted();
    } catch (e) {
      alert(e.response?.data?.error || "Submission failed");
    }
  };
  return (
    <div className="card">
      <input
        placeholder="File name or URL"
        value={file}
        onChange={(e) => setFile(e.target.value)}
      />
      <button onClick={submit}>Submit</button>
    </div>
  );
}
