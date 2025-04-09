const mongoose = require('mongoose');

const hospitalRequestSchema = new mongoose.Schema({
  // Basic Information
  hospitalName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^\d{10}$/.test(v);
      },
      message: props => `${props.value} is not a valid phone number!`
    }
  },
  password: {
    type: String,
    required: true
  },

  // Hospital Details
  hospitalType: {
    type: String,
    required: true,
    enum: ["Government", "Private", "Clinic", "Multispecialty", "Specialty Hospital", "Others"]
  },
  year: {
    type: String,
    required: true
  },
  beds: {
    type: String,
    required: true
  },
  specialties: [{
    type: String,
    enum: [
      "Gynecology",
      "Cardiology",
      "Pediatrics",
      "Orthopedics",
      "Neurology",
      "Oncology",
      "General Surgery",
      "Urology",
      "Dermatology",
      "ENT",
      "Others"
    ]
  }],

  // Registration Details
  regNumber: {
    type: String,
    required: true,
    unique: true
  },
  regCertificate: {
    type: String, // Base64 string
    required: true
  },
  otherLicenses: [{
    type: String // Array of Base64 strings
  }],
  gstNumber: {
    type: String
  },

  // Address Details
  address: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  state: {
    type: String,
    required: true,
    enum: [
      "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
      "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
      "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
      "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
      "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
    ]
  },
  pincode: {
    type: String,
    required: true,
    trim: true
  },
  mapsUrl: {
    type: String,
    trim: true
  },

  // Request Status
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Explicitly specify the collection name
module.exports = mongoose.model('HospitalRequest', hospitalRequestSchema, 'hospital_requests'); 