import express from "express";
import {
  addLesson,
  getLessonsByCourse,
} from "../controllers/lessonsController.js";
import { authMiddleware, requireTeacherOrAdmin } from "../middleware/auth.js";
const router = express.Router();

router.post("/", authMiddleware, requireTeacherOrAdmin, addLesson);
router.get("/course/:courseId", getLessonsByCourse);

export default router;
