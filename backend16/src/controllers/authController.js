const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.signup = async (req, res) => {
  try {
    console.log('Signup request received:', req.body);
    const {
      username,
      email,
      password,
      fullName,
      mobile,
      bloodGroup,
      weight,
      pregDate,
      expectedDelivery,
      address,
      medicalHistory,
      emergencyContact,
      hospitalName,
      hospitalAddress
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    console.log('Existing user check:', existingUser);
    
    if (existingUser) {
      console.log('User already exists');
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Password hashed successfully');

    // Create new user
    const user = new User({
      username,
      email,
      password: hashedPassword,
      fullName,
      mobile,
      bloodGroup,
      weight,
      pregDate,
      expectedDelivery,
      address,
      medicalHistory,
      emergencyContact,
      hospitalName,
      hospitalAddress
    });

    console.log('Attempting to save user:', { username, email, fullName });
    const savedUser = await user.save();
    console.log('User saved successfully:', savedUser._id);

    res.status(201).json({ 
      message: 'User created successfully',
      userId: savedUser._id 
    });
  } catch (error) {
    console.error('Error in signup:', error);
    res.status(500).json({ 
      message: 'Error creating user', 
      error: error.message 
    });
  }
};

exports.signin = async (req, res) => {
  try {
    console.log('Signin request received:', { email: req.body.email });
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    console.log('User found:', user ? 'Yes' : 'No');
    
    if (!user) {
      console.log('User not found');
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    console.log('Password validation:', isValidPassword ? 'Success' : 'Failed');
    
    if (!isValidPassword) {
      console.log('Invalid password');
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log('Login successful for user:', user._id);
    res.status(200).json({ 
      message: 'Login successful', 
      user: { 
        id: user._id, 
        username: user.username, 
        email: user.email 
      }
    });
  } catch (error) {
    console.error('Error in signin:', error);
    res.status(500).json({ 
      message: 'Error signing in', 
      error: error.message 
    });
  }
};

// Get user profile
exports.getUserProfile = async (req, res) => {
  try {
    console.log('Fetching profile for user ID:', req.params.id);
    const user = await User.findById(req.params.id);
    console.log('Found user data:', user);
    
    if (!user) {
      console.log('User not found');
      return res.status(404).json({ message: 'User not found' });
    }

    // Convert Mongoose document to plain object
    const userData = user.toObject();
    console.log('Sending user data:', userData);
    
    res.json(userData);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Error fetching user profile' });
  }
};

// Update user profile
exports.updateUserProfile = async (req, res) => {
  try {
    const {
      fullName,
      mobile,
      bloodGroup,
      weight,
      pregDate,
      expectedDelivery,
      address,
      medicalHistory,
      emergencyContact,
      hospitalName,
      hospitalAddress,
      profilePic
    } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update user fields
    user.fullName = fullName || user.fullName;
    user.mobile = mobile || user.mobile;
    user.bloodGroup = bloodGroup || user.bloodGroup;
    user.weight = weight || user.weight;
    user.pregDate = pregDate || user.pregDate;
    user.expectedDelivery = expectedDelivery || user.expectedDelivery;
    user.address = address || user.address;
    user.medicalHistory = medicalHistory || user.medicalHistory;
    user.emergencyContact = emergencyContact || user.emergencyContact;
    user.hospitalName = hospitalName || user.hospitalName;
    user.hospitalAddress = hospitalAddress || user.hospitalAddress;
    user.profilePic = profilePic || user.profilePic;

    await user.save();
    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ message: 'Error updating user profile' });
  }
}; 