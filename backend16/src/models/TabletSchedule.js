const mongoose = require('mongoose');

const tabletScheduleSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  tabletName: {
    type: String,
    required: true,
    trim: true
  },
  frequency: {
    type: String,
    required: true,
    enum: ['Daily', 'Alternate Days', 'Weekly']
  },
  timeSlot: {
    type: String,
    required: true,
    enum: ['Morning', 'Afternoon', 'Night']
  },
  duration: {
    type: Number,
    required: true,
    min: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create a compound index on date and userId to prevent duplicate schedules
tabletScheduleSchema.index({ date: 1, userId: 1, tabletName: 1, timeSlot: 1 }, { unique: true });

const TabletSchedule = mongoose.model('TabletSchedule', tabletScheduleSchema);

module.exports = TabletSchedule; 