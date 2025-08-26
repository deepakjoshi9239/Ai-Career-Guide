
const ContactMessage = require('../models/ContactMessage');

exports.contactCommunityTeam = async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  try {
    // Store message in MongoDB only
    await ContactMessage.create({ name, email, message });
    res.json({ success: true, message: 'Message stored successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to store message.' });
  }
};
