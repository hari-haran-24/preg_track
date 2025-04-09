const express = require('express');
const router = express.Router();
const HospitalRequest = require('../models/HospitalRequest');

// Hospital signup request
router.post('/hospital-requests', async (req, res) => {
  try {
    const request = new HospitalRequest(req.body);
    await request.save();
    res.status(201).json({ message: 'Request submitted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router; 