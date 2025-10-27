import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const SECRET = process.env.JWT_SECRET || "supersecretkey";

export const register = (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "Missing fields" });
  const hash = bcrypt.hashSync(password, 8);
  const q = "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";
  db.query(q, [name, email, hash, role || "student"], (err, result) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ msg: "Registered", userId: result.insertId });
  });
};

export const login = (req, res) => {
  const { email, password } = req.body;
  const q = "SELECT * FROM users WHERE email=?";
  db.query(q, [email], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "User not found" });
    const user = results[0];
    const ok = bcrypt.compareSync(password, user.password);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    const token = jwt.sign(
      { user_id: user.user_id, role: user.role, name: user.name },
      SECRET,
      { expiresIn: "7d" }
    );
    res.json({ token });
  });
};

export const me = (req, res) => {
  // req.user comes from auth middleware
  res.json({ user: req.user });
};
