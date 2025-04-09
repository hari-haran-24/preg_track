const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

// Create a new appointment
router.post('/user/:userId', appointmentController.createAppointment);

// Get all appointments for a user
router.get('/user/:userId', appointmentController.getUserAppointments);

// Get appointments for a specific date
router.get('/date/:date', appointmentController.getAppointmentsByDate);

// Update an appointment
router.put('/:appointmentId', appointmentController.updateAppointment);

// Delete an appointment
router.delete('/:appointmentId', appointmentController.deleteAppointment);

module.exports = router; 