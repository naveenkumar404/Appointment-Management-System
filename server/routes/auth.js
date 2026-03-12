const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// User registration endpoint - handles new account creation
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  
  try {
    // Validate if user email already exists in database
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Generate secure password hash using bcrypt
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Initialize new user document with provided details
    const newUser = new User({ 
      name, 
      email: email.toLowerCase(), 
      password: hashedPassword 
    });
    
    // Persist user data to MongoDB
    await newUser.save();
    
    console.log(`✅ New user registered: ${email}`);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// User authentication endpoint - validates credentials and returns JWT
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    // Retrieve user record from database
    const userRecord = await User.findOne({ email: email.toLowerCase() });
    if (!userRecord) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Verify password against stored hash
    const passwordMatches = await bcrypt.compare(password, userRecord.password);
    if (!passwordMatches) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Create JWT token with user identifier
    const authToken = jwt.sign(
      { userId: userRecord._id }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );
    
    console.log(`✅ User logged in: ${email}`);
    
    // Return token and sanitized user data
    res.json({ 
      token: authToken, 
      user: { 
        id: userRecord._id, 
        name: userRecord.name, 
        email: userRecord.email 
      } 
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Retrieve authenticated user profile information
router.get('/profile', async (req, res) => {
  const authToken = req.headers['authorization'];
  
  if (!authToken) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    // Decode and verify JWT token
    const decodedToken = jwt.verify(authToken, process.env.JWT_SECRET);
    
    // Fetch user data excluding password field
    const userProfile = await User.findById(decodedToken.userId).select('-password');
    
    if (!userProfile) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(userProfile);
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Update user profile with new information
router.put('/profile', async (req, res) => {
  const authToken = req.headers['authorization'];
  
  if (!authToken) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    // Extract user ID from JWT
    const decodedToken = jwt.verify(authToken, process.env.JWT_SECRET);
    const { name, phone, bio } = req.body;
    
    // Update user document with new values
    const updatedProfile = await User.findByIdAndUpdate(
      decodedToken.userId,
      { $set: { name, phone, bio } },
      { new: true }
    ).select('-password');
    
    if (!updatedProfile) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(updatedProfile);
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

module.exports = router;
