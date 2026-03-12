const express = require('express');
const AppointmentModel = require('../models/Appointment');
const UserModel = require('../models/User');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Middleware: Verify JWT token and extract user ID
function verifyUserAuth(req, res, next) {
  const authToken = req.headers['authorization'];
  
  if (!authToken) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decodedData = jwt.verify(authToken, process.env.JWT_SECRET);
    req.userId = decodedData.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// Endpoint: Create new appointment slot for authenticated user
router.post('/create', verifyUserAuth, async (req, res) => {
  const { date, type } = req.body;
  
  try {
    if (!date) {
      console.error('Missing date in request body:', req.body);
      return res.status(400).json({ message: 'Date is required' });
    }
    
    // Initialize appointment document with user-provided data
    const newAppointment = new AppointmentModel({ 
      user: req.userId, 
      clientName: '', 
      clientEmail: '', 
      date,
      type: type || 'Consultation',
      status: 'pending'
    });
    
    await newAppointment.save();
    console.log(`✅ Appointment slot created: ${date} - Type: ${type}`);
    res.status(201).json(newAppointment);
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Endpoint: Public booking - allows clients to book available slots
router.post('/book/:userId', async (req, res) => {
  const { clientName, clientEmail, date, type } = req.body;
  
  try {
    // Validate required booking information
    if (!clientName || !clientEmail || !date) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Create booking record with client details
    const bookingRecord = new AppointmentModel({ 
      user: req.params.userId, 
      clientName, 
      clientEmail, 
      date,
      type: type || 'Consultation',
      status: 'pending'
    });
    
    await bookingRecord.save();
    console.log(`✅ Appointment booked by ${clientName} for ${date}`);
    res.status(201).json(bookingRecord);
  } catch (error) {
    console.error('Error booking appointment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Endpoint: Retrieve all appointments for authenticated user
router.get('/my', verifyUserAuth, async (req, res) => {
  try {
    // Fetch and sort appointments by date ascending
    const userAppointments = await AppointmentModel.find({ user: req.userId }).sort({ date: 1 });
    res.json(userAppointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Endpoint: Modify appointment status or notes
router.patch('/update/:id', async (req, res) => {
  const { status, notes } = req.body;
  
  try {
    const updateFields = {};
    if (status) updateFields.status = status;
    if (notes !== undefined) updateFields.notes = notes;
    
    // Apply updates to appointment document
    const modifiedAppointment = await AppointmentModel.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true }
    );
    
    if (!modifiedAppointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    
    console.log(`✅ Appointment updated: ${req.params.id}`);
    res.json(modifiedAppointment);
  } catch (error) {
    console.error('Error updating appointment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Endpoint: Remove appointment from system
router.delete('/delete/:id', async (req, res) => {
  try {
    const deletedAppointment = await AppointmentModel.findByIdAndDelete(req.params.id);
    
    if (!deletedAppointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    
    console.log(`✅ Appointment deleted: ${req.params.id}`);
    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Error deleting appointment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
