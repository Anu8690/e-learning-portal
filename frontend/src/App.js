import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Courses from "./components/Courses";
import Lessons from "./components/Lessons";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <div className="container">
          <Link to="/courses" style={{ marginRight: 12 }}>
            Courses
          </Link>
          <Link to="/login" style={{ marginRight: 12 }}>
            Login
          </Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/lessons/:id" element={<Lessons />} />
          <Route path="/" element={<Courses />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
