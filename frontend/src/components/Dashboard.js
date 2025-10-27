import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  if (!user) return <div>Please login to access the portal.</div>;

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <p>Role: {user.role}</p>

      <div
        style={{
          display: "grid",
          gap: 12,
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          marginTop: 12,
        }}
      >
        <div className="card">
          <h3>My Courses</h3>
          <p>See courses you're enrolled in</p>
          <Link to="/my-courses">Open</Link>
        </div>

        <div className="card">
          <h3>All Courses</h3>
          <p>Browse courses and enroll</p>
          <Link to="/courses">Browse</Link>
        </div>

        <div className="card">
          <h3>Assignments</h3>
          <p>View assignments by course</p>
          <Link to="/courses">Open</Link>
        </div>

        <div className="card">
          <h3>Announcements</h3>
          <p>Course announcements & news</p>
          <Link to="/courses">Open</Link>
        </div>
      </div>
    </div>
  );
}
