import express from "express";
import {
  addSubmission,
  getSubmissionsForAssignment,
} from "../controllers/submissionsController.js";
import { authMiddleware } from "../middleware/auth.js";
const router = express.Router();

router.post("/", authMiddleware, addSubmission);
router.get("/assignment/:assignId", getSubmissionsForAssignment);

export default router;
