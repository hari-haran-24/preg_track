const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/signup', authController.signup);
router.post('/signin', authController.signin);

// Get user profile
router.get('/user/:id', authController.getUserProfile);

// Update user profile
router.put('/user/:id', authController.updateUserProfile);

module.exports = router; 