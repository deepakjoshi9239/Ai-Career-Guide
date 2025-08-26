import express from "express";
import { generateInterviewQuestions, evaluateInterviewAnswer, InterviewPrepPayloadZ } from "../utils/interview.js";
import { auth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { z } from "zod";

const EvaluatePayloadZ = z.object({
  question: z.string().min(5),
  userAnswer: z.string().min(5)
});

const router = express.Router();

router.use(auth);

// POST /api/interview/questions
router.post(
  "/questions",
  asyncHandler(async (req, res) => {
    console.log("[DEBUG] Received payload:", req.body);
    const parsed = InterviewPrepPayloadZ.parse(req.body);
    const questions = await generateInterviewQuestions(parsed);
    res.status(200).json({ success: true, questions });
  })
);

// POST /api/interview/evaluate
router.post(
  "/evaluate",
  asyncHandler(async (req, res) => {
    const { question, userAnswer } = EvaluatePayloadZ.parse(req.body);
    const result = await evaluateInterviewAnswer({ question, userAnswer });
    res.status(200).json({ success: true, ...result });
  })
);

export default router;
