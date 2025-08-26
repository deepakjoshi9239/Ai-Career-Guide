import { z } from "zod";

export const GeneratePayloadZ = z.object({
	goal: z.string().min(2),
	timeline: z.string().min(2),
	currentSkills: z.array(z.string()).optional(),
});

export const RoadmapStepZ = z.object({
	title: z.string(),
	description: z.string().optional(),
	status: z.enum(["todo", "in_progress", "done"]).optional(),
});

export const RoadmapZ = z.object({
	goal: z.string(),
	timeline: z.string(),
	steps: z.array(RoadmapStepZ),
});
