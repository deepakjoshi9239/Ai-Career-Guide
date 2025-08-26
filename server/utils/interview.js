import { z } from "zod";
import OpenAI from "openai";

// Zod schema for input validation
export const InterviewPrepPayloadZ = z.object({
  role: z.string().min(2),
  topics: z.array(z.string()).optional(),
  type: z.enum(["technical", "behavioral", "hr", "system_design", "dsa"]).optional(),
  numQuestions: z.number().min(1).max(20).default(5),
  userAnswer: z.string().optional(),
});

// System prompt for interview Q&A
const INTERVIEW_SYSTEM = `
You are an expert technical interviewer.
You MUST output ONLY valid JSON, with no extra text, markdown, or commentary.
Output STRICT JSON following this schema:
{
  "questions": Array<{
    "question": string,
    "type": "technical" | "behavioral" | "hr" | "system_design" | "dsa",
    "answer": string,
    "explanation": string
  }>
}
Given the user's role (e.g., Frontend Developer, Backend Developer, Data Scientist, etc.), generate mock interview questions and answers. Mix technical, behavioral, HR, and system design questions as appropriate. For each, provide a model answer and a brief explanation. NO extra commentary, markdown, or explanation outside the JSON.
If you do not follow this, your output will be discarded.
`.trim();

export async function generateInterviewQuestions({ role, level, topics, count }) {
  // Static fallback questions by role and level
  const staticQuestions = {
    "Frontend Developer": {
      beginner: [
        "What is HTML and why is it important?",
        "Explain the difference between class and id in CSS.",
        "What is the DOM?",
        "How do you include JavaScript in an HTML page?",
        "What is responsive design?"
      ],
      advanced: [
        "Explain the virtual DOM and how React uses it.",
        "How do you optimize frontend performance?",
        "Describe the CSS Flexbox and Grid systems.",
        "What are web accessibility best practices?",
        "How do you manage state in large React applications?"
      ]
    },
    "Backend Developer": {
      beginner: [
        "What is a REST API?",
        "Explain CRUD operations.",
        "What is a database index?",
        "How do you handle user authentication?",
        "What is Express.js?"
      ],
      advanced: [
        "Explain middleware in Express.js.",
        "How do you design a scalable API?",
        "What is database replication?",
        "How do you secure sensitive data on the backend?",
        "Describe the event loop in Node.js."
      ]
    },
    "Data Scientist": {
      beginner: [
        "What is supervised vs unsupervised learning?",
        "Explain the bias-variance tradeoff.",
        "What is a confusion matrix?",
        "How do you handle missing data?",
        "What is feature engineering?"
      ],
      advanced: [
        "Describe the steps in building a machine learning pipeline.",
        "What is regularization and why is it important?",
        "Explain PCA (Principal Component Analysis).",
        "How do you tune hyperparameters?",
        "What is cross-validation?"
      ]
    }
    // Add more roles as needed
  };
  const domain = staticQuestions[role] || staticQuestions["Frontend Developer"];
  const levelKey = (level && domain[level]) ? level : "beginner";
  const questions = domain[levelKey].slice(0, count || 5);
  return { questions };
}

// AI evaluation of user answer
export async function evaluateInterviewAnswer({ question, userAnswer }) {
  const client = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
  });
  const prompt = `Evaluate this candidate's answer:\n\nQuestion: ${question}\n\nAnswer: ${userAnswer}\n\nGive feedback on correctness, clarity, and improvements.`;
  const completion = await client.chat.completions.create({
    model: "meta-llama/llama-3-8b-instruct",
    messages: [{ role: "user", content: prompt }],
  });
  const feedback = completion.choices[0].message.content;
  return { feedback };
}
