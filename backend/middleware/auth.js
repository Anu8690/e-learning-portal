import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const SECRET = process.env.JWT_SECRET || "supersecretkey";

export function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "No token" });
  const token = auth.split(" ")[1];
  try {
    const data = jwt.verify(token, SECRET);
    req.user = data;
    next();
  } catch (e) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

// helper to allow only teachers/admins
export function requireTeacherOrAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ error: "No user" });
  if (req.user.role === "teacher" || req.user.role === "admin") return next();
  return res.status(403).json({ error: "Forbidden" });
}
