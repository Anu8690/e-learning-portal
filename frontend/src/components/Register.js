import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const nav = useNavigate();

  const submit = async () => {
    try {
      await api.post("/auth/register", form);
      alert("Registered");
      nav("/login");
    } catch (e) {
      alert(e.response?.data?.error || "Register failed");
    }
  };

  return (
    <div style={{ maxWidth: 500 }}>
      <h2>Register</h2>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <select
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      >
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>
      <button onClick={submit}>Register</button>
    </div>
  );
}
