import express from "express";
import {
  createCourse,
  getCourses,
  getCourseById,
  deleteCourse,
} from "../controllers/coursesController.js";
import { authMiddleware, requireTeacherOrAdmin } from "../middleware/auth.js";
const router = express.Router();

router.post("/", authMiddleware, requireTeacherOrAdmin, createCourse);
router.get("/", getCourses);
router.get("/:id", getCourseById);
router.delete("/:id", authMiddleware, requireTeacherOrAdmin, deleteCourse);

export default router;
