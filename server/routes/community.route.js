const express = require('express');
const router = express.Router();
const { contactCommunityTeam } = require('../controllers/community.controller');

router.post('/contact', contactCommunityTeam);

module.exports = router;
