import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.route.js";
import roadmapRoutes from "./routes/roadmap.route.js";
import chatRoutes from "./routes/chat.route.js";
import chatbaseRoutes from "./routes/chatbase.route.js";
import interviewRoutes from "./routes/interview.route.js";
import communityRoutes from "./routes/community.route.js";

// import fetch from "node-fetch";
import { notFound, errorHandler } from "./middleware/error.js";

const app = express();

// security & parsing
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

// basic rate limit
const limiter = rateLimit({ windowMs: 60_000, max: 60 });
app.use(limiter);


// routes
app.use("/api/auth", authRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/chatbase", chatbaseRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/community", communityRoutes);

// Hugging Face chatbot endpoint removed

// errors
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`🚀 Server on :${PORT}`)))
  .catch((e) => {
    console.error("DB connection failed", e);
    process.exit(1);
  });
