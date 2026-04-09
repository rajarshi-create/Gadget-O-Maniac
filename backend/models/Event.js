const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  maxTeamMembers: {
    type: Number,
    required: true
  },
  rules: [{
    type: String,
    required: true
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  registrationDeadline: {
    type: Date,
    required: true
  },
  maxRegistrations: {
    type: Number,
    default: null // null means unlimited
  },
  currentRegistrations: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for faster queries
eventSchema.index({ id: 1 });
eventSchema.index({ category: 1 });
eventSchema.index({ isActive: 1 });

module.exports = mongoose.model('Event', eventSchema);
