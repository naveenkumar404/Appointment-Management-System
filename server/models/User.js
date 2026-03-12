const mongoose = require('mongoose');

// Define user account schema with validation rules
const userAccountSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true, 
    trim: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  phone: { 
    type: String 
  },
  bio: { 
    type: String 
  },
  isBlocked: { 
    type: Boolean, 
    default: false 
  },
  isApproved: { 
    type: Boolean, 
    default: true 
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

// Pre-save hook: Update timestamp before saving document
userAccountSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Export User model for database operations
module.exports = mongoose.model('User', userAccountSchema);
