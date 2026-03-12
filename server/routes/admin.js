const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const AdminAction = require('../models/AdminAction');

const router = express.Router();

// Admin authentication middleware
function adminAuth(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    req.adminId = decoded.adminId;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// Log admin action
async function logAction(adminId, action, targetType, targetId, targetName, details) {
  try {
    const adminAction = new AdminAction({
      admin: adminId,
      action,
      targetType,
      targetId,
      targetName,
      details
    });
    await adminAction.save();
  } catch (err) {
    console.error('Error logging admin action:', err);
  }
}

// Admin login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { adminId: admin._id, role: 'admin' }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1d' }
    );
    
    console.log(`✅ Admin logged in: ${email}`);
    res.json({ 
      token, 
      admin: { 
        id: admin._id, 
        name: admin.name, 
        email: admin.email,
        role: admin.role
      } 
    });
  } catch (err) {
    console.error('Admin login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Get dashboard statistics
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const blockedUsers = await User.countDocuments({ isBlocked: true });
    const totalAppointments = await Appointment.countDocuments();
    const pendingAppointments = await Appointment.countDocuments({ status: 'pending' });
    const confirmedAppointments = await Appointment.countDocuments({ status: 'confirmed' });
    const cancelledAppointments = await Appointment.countDocuments({ status: 'cancelled' });
    const recentActions = await AdminAction.find()
      .populate('admin', 'name email')
      .sort({ timestamp: -1 })
      .limit(10);

    res.json({
      users: {
        total: totalUsers,
        blocked: blockedUsers,
        active: totalUsers - blockedUsers
      },
      appointments: {
        total: totalAppointments,
        pending: pendingAppointments,
        confirmed: confirmedAppointments,
        cancelled: cancelledAppointments
      },
      recentActions
    });
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all users
router.get('/users', adminAuth, async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all appointments
router.get('/appointments', adminAuth, async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('user', 'name email')
      .sort({ date: -1 });
    res.json(appointments);
  } catch (err) {
    console.error('Error fetching appointments:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Block/Unblock user
router.patch('/users/:id/block', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    await logAction(
      req.adminId,
      user.isBlocked ? 'block' : 'unblock',
      'user',
      user._id,
      user.name,
      `User ${user.isBlocked ? 'blocked' : 'unblocked'}`
    );

    console.log(`✅ User ${user.isBlocked ? 'blocked' : 'unblocked'}: ${user.email}`);
    res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'} successfully`, user });
  } catch (err) {
    console.error('Error blocking/unblocking user:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete user
router.delete('/users/:id', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete all user's appointments
    await Appointment.deleteMany({ user: req.params.id });

    await logAction(
      req.adminId,
      'delete',
      'user',
      user._id,
      user.name,
      `User and all appointments deleted`
    );

    await User.findByIdAndDelete(req.params.id);

    console.log(`✅ User deleted: ${user.email}`);
    res.json({ message: 'User and all appointments deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update appointment status
router.patch('/appointments/:id/status', adminAuth, async (req, res) => {
  const { status } = req.body;
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('user', 'name email');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    await logAction(
      req.adminId,
      'update',
      'appointment',
      appointment._id,
      `${appointment.user?.name || 'Unknown'} - ${appointment.date}`,
      `Status changed to ${status}`
    );

    console.log(`✅ Appointment status updated: ${appointment._id} -> ${status}`);
    res.json(appointment);
  } catch (err) {
    console.error('Error updating appointment:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete appointment
router.delete('/appointments/:id', adminAuth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('user', 'name');
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    await logAction(
      req.adminId,
      'delete',
      'appointment',
      appointment._id,
      `${appointment.user?.name || 'Unknown'} - ${appointment.date}`,
      'Appointment deleted by admin'
    );

    await Appointment.findByIdAndDelete(req.params.id);

    console.log(`✅ Appointment deleted: ${req.params.id}`);
    res.json({ message: 'Appointment deleted successfully' });
  } catch (err) {
    console.error('Error deleting appointment:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get admin activity logs
router.get('/activity-logs', adminAuth, async (req, res) => {
  try {
    const logs = await AdminAction.find()
      .populate('admin', 'name email')
      .sort({ timestamp: -1 })
      .limit(100);
    res.json(logs);
  } catch (err) {
    console.error('Error fetching activity logs:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user details with appointments
router.get('/users/:id', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const appointments = await Appointment.find({ user: req.params.id }).sort({ date: -1 });
    
    res.json({ user, appointments });
  } catch (err) {
    console.error('Error fetching user details:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
