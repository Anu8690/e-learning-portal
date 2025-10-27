import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Courses from "./components/Courses";
import Lessons from "./components/Lessons";
import Dashboard from "./components/Dashboard";
import MyCourses from "./components/MyCourses";
import CourseDetail from "./components/CourseDetail";
import AssignmentsPage from "./components/AssignmentsPage";
import AssignmentDetail from "./components/AssignmentDetail";
import SubmissionsPage from "./components/SubmissionsPage";
import AnnouncementsPage from "./components/AnnouncementsPage";
import FeedbackPage from "./components/FeedbackPage";
import { AuthProvider } from "./contexts/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav>
          <div className="container">
            <Link to="/dashboard" style={{ marginRight: 12 }}>
              Dashboard
            </Link>
            <Link to="/courses" style={{ marginRight: 12 }}>
              Courses
            </Link>
            <Link to="/my-courses" style={{ marginRight: 12 }}>
              My Courses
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
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/my-courses" element={<MyCourses />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/assignments/:id" element={<AssignmentsPage />} />
            <Route path="/assignment/:id" element={<AssignmentDetail />} />
            <Route path="/submissions/:id" element={<SubmissionsPage />} />
            <Route path="/announcements/:id" element={<AnnouncementsPage />} />
            <Route path="/feedback/:id" element={<FeedbackPage />} />
            <Route path="/lessons/:id" element={<Lessons />} />
            <Route path="/" element={<Dashboard />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
