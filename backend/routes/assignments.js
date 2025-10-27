import express from "express";
import {
  addAssignment,
  getAssignmentsByCourse,
} from "../controllers/assignmentsController.js";
import { authMiddleware, requireTeacherOrAdmin } from "../middleware/auth.js";
const router = express.Router();

router.post("/", authMiddleware, requireTeacherOrAdmin, addAssignment);
router.get("/course/:courseId", getAssignmentsByCourse);

export default router;
