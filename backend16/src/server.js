const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const tabletScheduleRoutes = require('./routes/tabletScheduleRoutes');
const noteRoutes = require('./routes/noteRoutes');
const chatRoutes = require('./routes/chatRoutes');
const adminRoutes = require('./routes/adminRoutes');
const hospitalRoutes = require('./routes/hospitalRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('Connected to MongoDB successfully');
  console.log('Database name:', mongoose.connection.name);
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Add connection event listeners
mongoose.connection.on('error', err => {
  console.error('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
});

// Chatbot route
app.post('/api/chatbot', async (req, res) => {
  try {
    const { message } = req.body;
    console.log('Received message:', message);

    // Initialize the Google Genai client
    const geminiApiKey = process.env.GEMINI_API_KEY;
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });

    // Construct the prompt with pregnancy-focused context
    const prompt = `You are an advanced AI model specialized in pregnancy tracking and providing personalized advice for expectant mothers. 
    The user has sent you this message: "${message}"
    
    Please provide a helpful, supportive, and informative response. Focus on pregnancy-related advice, health tips, and emotional support. 
    Keep the response concise (under 150 words) and friendly. Use bullet points for clarity if needed. 
    Do not include any disclaimers or unnecessary information.`;

    console.log('Sending prompt to Gemini API...');

    // Send the prompt to the Gemini API
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    console.log('Received response from Gemini API');

    // Return the AI-generated response
    res.json({ text: response.text });
  } catch (error) {
    console.error("Error processing /chatbot request:", error);
    res.status(500).json({ error: error.message });
  }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/tablet-schedules', tabletScheduleRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api', adminRoutes);
app.use('/api', hospitalRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 