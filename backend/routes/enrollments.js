import express from "express";
import {
  enrollStudent,
  getEnrollmentsForCourse,
} from "../controllers/enrollmentsController.js";
import { authMiddleware } from "../middleware/auth.js";
const router = express.Router();

router.post("/", authMiddleware, enrollStudent); // student enrolls (auth required)
router.get("/course/:courseId", getEnrollmentsForCourse);

export default router;
