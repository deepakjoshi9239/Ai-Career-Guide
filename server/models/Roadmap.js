import mongoose from "mongoose";

const ResourceSchema = new mongoose.Schema(
  {
    title: String,
    url: String,
    type: { type: String, enum: ["docs", "video", "course"] },
    provider: String,
    embedding: { type: [Number], default: undefined }
  },
  { _id: false }
);

const ProjectSchema = new mongoose.Schema(
  {
    title: String,
    brief: String,
    acceptanceCriteria: [String]
  },
  { _id: false }
);

const StepSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"]
    },
    skills: [String],
    resources: [ResourceSchema],
    projects: [ProjectSchema],
    status: { type: String, enum: ["todo", "in_progress", "done"], default: "todo" },
    embedding: { type: [Number], default: undefined }
  },
  { _id: true } // we want IDs for steps
);

const RoadmapSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    goal: String,
    timeline: String,
    currentSkills: [String],
    steps: [StepSchema],
    progress: {
      completedSteps: { type: Number, default: 0 },
      totalSteps: { type: Number, default: 0 },
      percent: { type: Number, default: 0 }
    },
    pdfUrl: String
  },
  { timestamps: true }
);

export const Roadmap = mongoose.model("Roadmap", RoadmapSchema);
