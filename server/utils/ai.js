// import OpenAI from "openai";
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
// import { chatMentor as hfChatMentor } from "./hf.js";

// System prompt for JSON roadmap
export const ROADMAP_SYSTEM = `
You are an expert AI career mentor. Output STRICT JSON following this schema:
{
  "goal": string,
  "timeline": string,
  "steps": Array<{
    "title": string,
    "description": string,
    "difficulty": "beginner" | "intermediate" | "advanced",
    "skills": string[],
    "resources": Array<{ "title": string, "url": string, "type": "docs" | "video" | "course", "provider": string }>,
    "projects": Array<{
      "title": string,
      "brief": string,
      "acceptanceCriteria": string[],
      "details": string, // a detailed project description and guidance
      "links": Array<{ "title": string, "url": string }>, // real project examples, GitHub repos, tutorials
      "aiTips": string // how to use free AI tools/platforms to help complete the project
    }>
  }>
}
Supported tracks include (but are not limited to):
- Web Development (Frontend, Backend, Full Stack)
- Data Science
- Cloud Engineering
- Cybersecurity
- AI/ML Engineering
- DevOps
- Mobile Development
Always tailor the roadmap steps, resources, and especially projects to the user's selected goal, timeline, and current skills. Use progressive difficulty and ensure each step builds on the previous.
For each step, recommend the best real resources (docs, blogs, YouTube, courses) with actual URLs from trusted providers (e.g., MDN, FreeCodeCamp, Coursera, YouTube, official docs, etc.).
For every project, provide:
- A clear, advanced, real-world problem statement
- A detailed project description and step-by-step guidance
- Acceptance criteria for completion
- At least 2 real links (GitHub repos, tutorials, or live demos)
- A tip on how to use free AI tools/platforms (like GitHub Copilot, Hugging Face, Google Colab, etc.) to help complete the project
Keep 6–10 steps, practical projects, and no extra commentary or explanation outside the JSON.
`;

export async function generateRoadmapWithAI({ goal, timeline, currentSkills }) {
  const messages = [
    { role: "system", content: ROADMAP_SYSTEM },
    { role: "user", content: JSON.stringify({ goal, timeline, currentSkills }) }
  ];

  const resp = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.3,
    messages,
    response_format: { type: "json_object" }
  });

  const text = resp.choices?.[0]?.message?.content || "{}";
  return JSON.parse(text);
}

// chatMentor is now handled directly in index.js (/api/chat endpoint)
