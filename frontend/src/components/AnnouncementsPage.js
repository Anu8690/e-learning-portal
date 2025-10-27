import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";

export default function AnnouncementsPage() {
  const { id } = useParams(); // course id
  const { user } = useContext(AuthContext);
  const [ann, setAnn] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get(`/announcements/course/${id}`)
      .then((r) => setAnn(r.data))
      .catch(() => {});
  }, [id]);

  const add = async () => {
    try {
      await api.post("/announcements", {
        course_id: Number(id),
        title,
        message,
      });
      setTitle("");
      setMessage("");
      const res = await api.get(`/announcements/course/${id}`);
      setAnn(res.data);
    } catch (e) {
      alert(e.response?.data?.error || "Failed");
    }
  };

  return (
    <div>
      <h2>Announcements</h2>
      {ann.map((a) => (
        <div key={a.announce_id} className="card">
          <h4>{a.title}</h4>
          <p>{a.message}</p>
          <small>{new Date(a.created_at).toLocaleString()}</small>
        </div>
      ))}

      {user && (user.role === "teacher" || user.role === "admin") && (
        <div className="card">
          <h3>Post Announcement</h3>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ height: 80 }}
          />
          <button onClick={add}>Post</button>
        </div>
      )}
    </div>
  );
}
