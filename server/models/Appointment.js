const mongoose = require('mongoose');

// Schema definition for appointment scheduling system
const schedulingSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  clientName: { 
    type: String, 
    default: '' 
  },
  clientEmail: { 
    type: String, 
    default: '' 
  },
  type: { 
    type: String, 
    default: 'Consultation' 
  },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'cancelled'], 
    default: 'pending' 
  },
  notes: { 
    type: String, 
    default: '' 
  },
  date: { 
    type: Date, 
    required: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Middleware: Update modification timestamp on save
schedulingSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Export Appointment model for database interactions
module.exports = mongoose.model('Appointment', schedulingSchema);
