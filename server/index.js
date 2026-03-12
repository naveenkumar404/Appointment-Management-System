require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import route handlers
const authenticationRoutes = require('./routes/auth');
const appointmentManagementRoutes = require('./routes/appointments');
const adminControlRoutes = require('./routes/admin');

// Initialize Express application
const application = express();

// Configure middleware
application.use(cors());
application.use(express.json());

// Register API route handlers
application.use('/api/auth', authenticationRoutes);
application.use('/api/appointments', appointmentManagementRoutes);
application.use('/api/admin', adminControlRoutes);

// Server configuration
const SERVER_PORT = process.env.PORT || 5000;

// Establish MongoDB connection and start server
mongoose.connect(process.env.MONGO_URI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
})
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    
    application.listen(SERVER_PORT, () => {
      console.log(`🚀 Server running on port ${SERVER_PORT}`);
    });
  })
  .catch(error => {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  });
