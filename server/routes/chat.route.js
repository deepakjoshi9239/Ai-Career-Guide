import { Router } from "express";
import crypto from "crypto";
import { auth } from "../middleware/auth.js";
import { sendMessage } from "../controllers/chat.controller.js";

const router = Router();
router.use(auth);
router.post("/", sendMessage);

router.get("/hmac", (req, res) => {
  // You should have authentication middleware to get req.user.id
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const secret = process.env.CHATBASE_SECRET;
  const hash = crypto.createHmac("sha256", secret).update(userId).digest("hex");
  res.json({ hmac: hash, userId });
});

export default router;
