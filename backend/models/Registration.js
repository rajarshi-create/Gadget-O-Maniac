const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const registrationSchema = new mongoose.Schema({
  // Unique identification code
  registrationCode: {
    type: String,
    required: true,
    unique: true,
    default: () => {
      // Generate unique code like: GM2026ABC123
      const prefix = 'GM2026';
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let result = '';
      for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return prefix + result;
    }
  },
  
  // Event information
  eventId: {
    type: String,
    required: true,
    ref: 'Event'
  },
  eventTitle: {
    type: String,
    required: true
  },
  eventCategory: {
    type: String,
    required: true
  },
  maxTeamMembers: {
    type: Number,
    required: true
  },
  
  // Team information (for team events)
  teamName: {
    type: String,
    required: function() {
      return this.maxTeamMembers > 1;
    }
  },
  
  // Team Leader information
  teamLeader: {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    college: {
      type: String,
      required: true,
      trim: true
    },
    year: {
      type: String,
      required: true,
      enum: ['1st', '2nd', '3rd', '4th', '5th']
    }
  },
  
  // Team members array (for team events)
  teamMembers: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    college: {
      type: String,
      required: true,
      trim: true
    },
    year: {
      type: String,
      required: true,
      enum: ['1st', '2nd', '3rd', '4th', '5th']
    }
  }],
  
  // Registration metadata
  registrationDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['registered', 'confirmed', 'cancelled'],
    default: 'registered'
  },
  
  // Payment status (if applicable)
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  }
}, {
  timestamps: true
});

// Index for faster queries
registrationSchema.index({ registrationCode: 1 });
registrationSchema.index({ eventId: 1 });
registrationSchema.index({ 'teamLeader.email': 1 });
registrationSchema.index({ registrationDate: -1 });

module.exports = mongoose.model('Registration', registrationSchema);
