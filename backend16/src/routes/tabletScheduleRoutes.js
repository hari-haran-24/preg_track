const express = require('express');
const router = express.Router();
const tabletScheduleController = require('../controllers/tabletScheduleController');

// Create tablet schedules
router.post('/user/:userId', tabletScheduleController.createTabletSchedule);

// Get all tablet schedules for a user
router.get('/user/:userId', tabletScheduleController.getUserTabletSchedules);

// Get tablet schedules for a specific date
router.get('/date/:date', tabletScheduleController.getTabletSchedulesByDate);

// Delete a tablet schedule
router.delete('/:scheduleId', tabletScheduleController.deleteTabletSchedule);

module.exports = router; 