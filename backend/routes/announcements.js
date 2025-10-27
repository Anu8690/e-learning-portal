import express from "express";
import {
  addAnnouncement,
  getAnnouncementsForCourse,
} from "../controllers/announcementsController.js";
import { authMiddleware, requireTeacherOrAdmin } from "../middleware/auth.js";
const router = express.Router();

router.post("/", authMiddleware, requireTeacherOrAdmin, addAnnouncement);
router.get("/course/:courseId", getAnnouncementsForCourse);

export default router;
