const Chat = require('../models/Chat');
const User = require('../models/User');

// Get all messages
exports.getMessages = async (req, res) => {
  try {
    // Delete messages older than 24 hours
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    
    // Find the latest chat document
    const chat = await Chat.findOne().sort({ createdAt: -1 });
    
    if (chat) {
      // Filter out old messages
      chat.messages = chat.messages.filter(
        message => message.timestamp > twentyFourHoursAgo
      );
      
      // If there are any messages left, save the filtered messages
      if (chat.messages.length > 0) {
        await chat.save();
      } else {
        // If no messages left, delete the chat document
        await Chat.deleteOne({ _id: chat._id });
      }
    }

    // Return the filtered messages
    if (!chat || chat.messages.length === 0) {
      return res.json({ messages: [] });
    }
    
    res.json({ messages: chat.messages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Send a new message
exports.sendMessage = async (req, res) => {
  try {
    const { userId, content } = req.body;
    
    // Get user details
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Get or create chat document
    let chat = await Chat.findOne().sort({ createdAt: -1 });
    if (!chat) {
      chat = new Chat({ messages: [] });
    }

    // Add new message
    chat.messages.push({
      userId,
      userName: user.fullName,
      content,
      timestamp: new Date()
    });

    await chat.save();
    res.json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 