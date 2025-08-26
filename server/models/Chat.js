import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema(
  { role: { type: String, enum: ["system", "user", "assistant"] }, content: String },
  { _id: false }
);

const ChatSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: "Roadmap" },
    messages: [MessageSchema]
  },
  { timestamps: true }
);

export const Chat = mongoose.model("Chat", ChatSchema);
