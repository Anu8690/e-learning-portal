import express from "express";
import {
  addOrUpdateFeedback,
  getFeedbackForCourse,
} from "../controllers/feedbackController.js";
import { authMiddleware } from "../middleware/auth.js";
const router = express.Router();

router.post("/", authMiddleware, addOrUpdateFeedback);
router.get("/course/:courseId", getFeedbackForCourse);

export default router;
