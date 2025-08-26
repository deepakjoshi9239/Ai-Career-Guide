import { Router } from "express";
import { auth } from "../middleware/auth.js";
import {
  generateRoadmap,
  getRoadmap,
  listRoadmaps,
  updateStepStatus,
  saveCustomRoadmap
} from "../controllers/roadmap.controller.js";

const router = Router();
router.use(auth);
router.post("/generate", generateRoadmap);
router.get("/", listRoadmaps);
router.get("/:id", getRoadmap);
router.patch("/:id/step", updateStepStatus);
router.post("/", auth, saveCustomRoadmap);
// (Optional) export PDF endpoint can be added later
export default router;
