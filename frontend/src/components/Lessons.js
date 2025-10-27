import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useParams } from "react-router-dom";

export default function Lessons() {
  const { id } = useParams();
  const [lessons, setLessons] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    api
      .get(`/lessons/course/${id}`)
      .then((res) => setLessons(res.data))
      .catch(() => {});
  }, [id]);

  const add = async () => {
    try {
      await api.post("/lessons", {
        course_id: Number(id),
        title,
        content,
        video_url: videoUrl,
      });
      const res = await api.get(`/lessons/course/${id}`);
      setLessons(res.data);
      setTitle("");
      setContent("");
      setVideoUrl("");
    } catch (e) {
      alert(e.response?.data?.error || "Add failed");
    }
  };

  return (
    <div>
      <h2>Lessons</h2>

      {lessons.map((l) => (
        <div key={l.lesson_id} className="card">
          <h4>{l.title}</h4>
          <p>{l.content}</p>
          {l.video_url && (
            <div>
              <a href={l.video_url} target="_blank" rel="noreferrer">
                Watch video
              </a>
            </div>
          )}
        </div>
      ))}

      <div style={{ marginTop: 20 }} className="card">
        <h3>Add Lesson (teachers)</h3>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Video URL (optional)"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ height: 80 }}
        />
        <button onClick={add}>Add Lesson</button>
      </div>
    </div>
  );
}
