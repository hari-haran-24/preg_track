const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');

// Create or update a note
router.post('/user/:userId', noteController.createOrUpdateNote);

// Get all notes for a user
router.get('/user/:userId', noteController.getUserNotes);

// Get note for a specific date
router.get('/user/:userId/date/:date', noteController.getNoteByDate);

// Delete a note for a specific date
router.delete('/user/:userId/date/:date', noteController.deleteNote);

module.exports = router; 