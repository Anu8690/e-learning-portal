import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";

export default function FeedbackPage() {
  const { id } = useParams(); // course id
  const { user } = useContext(AuthContext);
  const [list, setList] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    api
      .get(`/feedback/course/${id}`)
      .then((r) => setList(r.data))
      .catch(() => {});
  }, [id]);

  const submit = async () => {
    try {
      await api.post("/feedback", {
        course_id: Number(id),
        rating: Number(rating),
        comment,
      });
      setComment("");
      const res = await api.get(`/feedback/course/${id}`);
      setList(res.data);
      alert("Thanks for the feedback");
    } catch (e) {
      alert(e.response?.data?.error || "Failed");
    }
  };

  return (
    <div>
      <h2>Feedback</h2>
      {list.map((f) => (
        <div key={f.feedback_id} className="card">
          <strong>{f.student_name}</strong> — {f.rating}/5
          <p>{f.comment}</p>
        </div>
      ))}

      {user && user.role === "student" && (
        <div className="card">
          <h3>Submit Feedback</h3>
          <label>Rating</label>
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value={5}>5</option>
            <option value={4}>4</option>
            <option value={3}>3</option>
            <option value={2}>2</option>
            <option value={1}>1</option>
          </select>
          <textarea
            placeholder="Comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{ height: 80 }}
          />
          <button onClick={submit}>Submit</button>
        </div>
      )}
    </div>
  );
}
