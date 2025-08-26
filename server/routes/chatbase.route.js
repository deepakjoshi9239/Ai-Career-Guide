import { Router } from "express";
import crypto from "crypto";
import { auth } from "../middleware/auth.js";

const router = Router();

// User must be authenticated to get HMAC
router.get("/hmac", auth, (req, res) => {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  const secret = process.env.CHATBASE_SECRET;
  if (!secret) return res.status(500).json({ error: "Chatbase secret not set" });
  const hash = crypto.createHmac("sha256", secret).update(userId).digest("hex");
  res.json({ hmac: hash, userId });
});

export default router;
