const mongoose = require('mongoose');

const adminActionSchema = new mongoose.Schema({
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true },
  action: { 
    type: String, 
    enum: ['approve', 'delete', 'update', 'create', 'block', 'unblock'], 
    required: true 
  },
  targetType: { 
    type: String, 
    enum: ['user', 'appointment'], 
    required: true 
  },
  targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
  targetName: { type: String },
  details: { type: String },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AdminAction', adminActionSchema);
