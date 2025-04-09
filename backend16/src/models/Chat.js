const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    expires: 86400 // 24 hours in seconds
  }
});

const chatSchema = new mongoose.Schema({
  messages: [messageSchema]
}, {
  timestamps: true
});

// Create TTL index on messages.timestamp
chatSchema.index({ 'messages.timestamp': 1 }, { expireAfterSeconds: 86400 });

module.exports = mongoose.model('Chat', chatSchema); 