const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// Get all messages
router.get('/messages', chatController.getMessages);

// Send a new message
router.post('/messages', chatController.sendMessage);

module.exports = router; 