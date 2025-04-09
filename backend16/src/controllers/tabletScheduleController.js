const TabletSchedule = require('../models/TabletSchedule');

// Create tablet schedules
exports.createTabletSchedule = async (req, res) => {
  try {
    const { date, tabletName, frequency, duration, timeSlot } = req.body;
    const userId = req.params.userId;

    // Calculate dates based on frequency and duration
    const schedules = [];
    let currentDate = new Date(date);
    const startDate = new Date(date);
    
    // Calculate number of entries based on frequency and duration
    let numberOfEntries;
    if (frequency === 'Daily') {
      numberOfEntries = duration;
    } else if (frequency === 'Alternate Days') {
      numberOfEntries = duration;
    } else if (frequency === 'Weekly') {
      numberOfEntries = duration;
    }

    // Create schedules for each entry
    for (let i = 0; i < numberOfEntries; i++) {
      const scheduleDate = new Date(startDate);
      
      if (frequency === 'Daily') {
        scheduleDate.setDate(startDate.getDate() + i);
      } else if (frequency === 'Alternate Days') {
        scheduleDate.setDate(startDate.getDate() + (i * 2));
      } else if (frequency === 'Weekly') {
        scheduleDate.setDate(startDate.getDate() + (i * 7));
      }

      schedules.push({
        userId,
        date: scheduleDate,
        tabletName,
        frequency,
        timeSlot,
        duration
      });
    }

    // Insert all schedules
    const createdSchedules = await TabletSchedule.insertMany(schedules);
    res.status(201).json({ message: 'Tablet schedules created successfully', schedules: createdSchedules });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Tablet schedule already exists for some of these dates and time slots' });
    } else {
      console.error('Error creating tablet schedules:', error);
      res.status(500).json({ message: 'Error creating tablet schedules' });
    }
  }
};

// Get tablet schedules for a user
exports.getUserTabletSchedules = async (req, res) => {
  try {
    const userId = req.params.userId;
    const schedules = await TabletSchedule.find({ userId })
      .sort({ date: 1 });
    res.json(schedules);
  } catch (error) {
    console.error('Error fetching tablet schedules:', error);
    res.status(500).json({ message: 'Error fetching tablet schedules' });
  }
};

// Get tablet schedules for a specific date
exports.getTabletSchedulesByDate = async (req, res) => {
  try {
    const { date } = req.params;
    const schedules = await TabletSchedule.find({ date })
      .populate('userId', 'fullName email');
    res.json(schedules);
  } catch (error) {
    console.error('Error fetching tablet schedules:', error);
    res.status(500).json({ message: 'Error fetching tablet schedules' });
  }
};

// Delete a tablet schedule
exports.deleteTabletSchedule = async (req, res) => {
  try {
    const { scheduleId } = req.params;
    const schedule = await TabletSchedule.findByIdAndDelete(scheduleId);
    
    if (!schedule) {
      return res.status(404).json({ message: 'Tablet schedule not found' });
    }

    res.json({ message: 'Tablet schedule deleted successfully' });
  } catch (error) {
    console.error('Error deleting tablet schedule:', error);
    res.status(500).json({ message: 'Error deleting tablet schedule' });
  }
}; 