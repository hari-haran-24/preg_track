const mongoose = require('mongoose');

const noteEntrySchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  }
});

const noteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  entries: [noteEntrySchema],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Create a compound index on userId and entries.date
noteSchema.index({ userId: 1, 'entries.date': 1 });

const Note = mongoose.model('Note', noteSchema);

module.exports = Note; 