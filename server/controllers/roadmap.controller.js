import { z } from "zod";
import { Roadmap } from "../models/Roadmap.js";
import { GeneratePayloadZ, RoadmapZ } from "../validators/roadmap.schema.js";
import { generateRoadmapWithAI } from "../utils/ai.js";

function computeProgress(steps) {
  const total = steps.length;
  const completed = steps.filter(s => s.status === "done").length;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  return { completedSteps: completed, totalSteps: total, percent };
}

export const generateRoadmap = async (req, res, next) => {
  try {
    const parsed = GeneratePayloadZ.parse(req.body);
    const ai = await generateRoadmapWithAI(parsed);
    const rm = RoadmapZ.parse(ai);

    const roadmap = await Roadmap.create({
      userId: req.user.id,
      goal: rm.goal,
      timeline: rm.timeline,
      currentSkills: parsed.currentSkills,
      steps: rm.steps.map(s => ({ ...s, status: "todo" })),
      progress: computeProgress(rm.steps)
    });

    res.status(201).json({ roadmap });
  } catch (e) {
    if (e instanceof z.ZodError) return res.status(400).json({ error: e.errors });
    next(e);
  }
};

export const getRoadmap = async (req, res, next) => {
  try {
    const roadmap = await Roadmap.findOne({ _id: req.params.id, userId: req.user.id });
    if (!roadmap) return res.status(404).json({ error: "Not found" });
    res.json({ roadmap });
  } catch (e) { next(e); }
};

export const listRoadmaps = async (req, res, next) => {
  try {
    const items = await Roadmap.find({ userId: req.user.id })
      .select("_id goal timeline progress createdAt updatedAt")
      .sort({ updatedAt: -1 });
    res.json({ items });
  } catch (e) { next(e); }
};

export const updateStepStatus = async (req, res, next) => {
  try {
    const { stepId, status } = req.body; // status: "todo" | "in_progress" | "done"
    if (!["todo","in_progress","done"].includes(status))
      return res.status(400).json({ error: "Invalid status" });

    const roadmap = await Roadmap.findOne({ _id: req.params.id, userId: req.user.id });
    if (!roadmap) return res.status(404).json({ error: "Not found" });

    const step = roadmap.steps.id(stepId);
    if (!step) return res.status(404).json({ error: "Step not found" });

    step.status = status;
    roadmap.progress = {
      ...roadmap.progress,
      ...((() => {
        const p = roadmap.steps;
        const total = p.length;
        const completed = p.filter(s => s.status === "done").length;
        const percent = total ? Math.round((completed / total) * 100) : 0;
        return { completedSteps: completed, totalSteps: total, percent };
      })())
    };

    await roadmap.save();
    res.json({ roadmap });
  } catch (e) { next(e); }
};

export const saveCustomRoadmap = async (req, res, next) => {
  try {
    const { goal, duration, skills, difficulty, estimatedHours, phases } = req.body;
    if (!goal || !duration || !phases || !Array.isArray(phases)) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const roadmap = await Roadmap.create({
      userId: req.user.id,
      goal,
      timeline: duration,
      currentSkills: skills,
      steps: phases.map((phase, idx) => ({
        title: phase.title,
        description: '',
        difficulty: (difficulty || 'beginner').toLowerCase(),
        skills: skills || [],
        resources: (phase.resources || []).map(r => ({ title: r, url: '', type: 'docs', provider: '' })),
        projects: [],
        status: 'todo',
      })),
      progress: { completedSteps: 0, totalSteps: phases.length, percent: 0 }
    });
    res.status(201).json({ roadmap });
  } catch (e) { next(e); }
};
