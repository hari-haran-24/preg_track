const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const HospitalRequest = require('../models/HospitalRequest');
const Hospital = require('../models/Hospital');

// Use the existing admin collection/schema, avoid redefining model
const Admin = mongoose.models.admin || mongoose.model('admin', new mongoose.Schema({
  userid: String,
  password: String
}), 'admin');

// Admin login route
router.post('/admin/login', async (req, res) => {
  const { userid, password } = req.body;
  console.log('Admin login attempt:', { userid });
  try {
    const admin = await Admin.findOne({
      userid: userid.trim(),
      password: password.trim()
    });
    console.log('Admin found:', admin);
    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    res.json({ message: 'Admin login successful', admin: { id: admin._id, userid: admin.userid } });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all hospital requests
router.get('/admin/hospital-requests', async (req, res) => {
  console.log('Fetching hospital requests...');
  try {
    const requests = await HospitalRequest.find().sort({ createdAt: -1 });
    console.log('Found hospital requests:', requests.length);
    res.json(requests);
  } catch (error) {
    console.error('Error fetching hospital requests:', error);
    res.status(500).json({ error: error.message });
  }
});

// Approve hospital request
router.post('/admin/hospital-requests/:id/approve', async (req, res) => {
  console.log('Approving hospital request:', req.params.id);
  try {
    const request = await HospitalRequest.findById(req.params.id);
    if (!request) {
      console.log('Request not found');
      return res.status(404).json({ error: 'Request not found' });
    }

    // Create new hospital from request
    const hospital = new Hospital({
      hospitalName: request.hospitalName,
      email: request.email,
      password: request.password,
      phone: request.phone,
      hospitalType: request.hospitalType,
      year: request.year,
      beds: request.beds,
      specialties: request.specialties,
      regNumber: request.regNumber,
      regCertificate: request.regCertificate,
      otherLicenses: request.otherLicenses,
      gstNumber: request.gstNumber,
      address: request.address,
      city: request.city,
      state: request.state,
      pincode: request.pincode,
      mapsUrl: request.mapsUrl
    });

    await hospital.save();
    console.log('Hospital created successfully');

    // Update request status
    request.status = 'approved';
    await request.save();
    console.log('Request status updated to approved');

    res.json({ message: 'Hospital request approved successfully' });
  } catch (error) {
    console.error('Error approving hospital request:', error);
    res.status(500).json({ error: error.message });
  }
});

// Reject hospital request
router.post('/admin/hospital-requests/:id/reject', async (req, res) => {
  console.log('Rejecting hospital request:', req.params.id);
  try {
    const request = await HospitalRequest.findById(req.params.id);
    if (!request) {
      console.log('Request not found');
      return res.status(404).json({ error: 'Request not found' });
    }

    request.status = 'rejected';
    await request.save();
    console.log('Request status updated to rejected');

    res.json({ message: 'Hospital request rejected successfully' });
  } catch (error) {
    console.error('Error rejecting hospital request:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router; 