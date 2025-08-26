
// This controller is no longer used. Chat is handled directly in index.js (/api/chat)
export const sendMessage = (req, res) => {
  res.status(501).json({ error: "Not implemented. Use /api/chat endpoint directly." });
};
