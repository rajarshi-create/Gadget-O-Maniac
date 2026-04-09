const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const validator = require('validator');
const { sendConfirmationEmail } = require('../utils/emailService');

// POST /api/registrations - Register for an event
router.post('/', async (req, res) => {
  try {
    const {
      eventId,
      teamName,
      teamLeader,
      teamMembers
    } = req.body;

    // Validate required fields
    if (!eventId || !teamLeader || !teamLeader.name || !teamLeader.email || !teamLeader.phone || !teamLeader.college || !teamLeader.year) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // Validate email format
    if (!validator.isEmail(teamLeader.email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    // Check if event exists and is active
    const event = await Event.findOne({ id: eventId, isActive: true });
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found or inactive'
      });
    }

    // Check registration deadline
    if (new Date() > event.registrationDeadline) {
      return res.status(400).json({
        success: false,
        message: 'Registration deadline has passed'
      });
    }

    // Check if registration limit reached
    if (event.maxRegistrations && event.currentRegistrations >= event.maxRegistrations) {
      return res.status(400).json({
        success: false,
        message: 'Registration limit reached for this event'
      });
    }

    // Validate team members for team events
    if (event.maxTeamMembers > 1) {
      if (!teamName || teamName.trim() === '') {
        return res.status(400).json({
          success: false,
          message: 'Team name is required for team events'
        });
      }

      if (!teamMembers || teamMembers.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'At least one team member is required'
        });
      }

      if (teamMembers.length > (event.maxTeamMembers - 1)) {
        return res.status(400).json({
          success: false,
          message: `Maximum ${event.maxTeamMembers - 1} team members allowed`
        });
      }

      // Validate each team member
      for (let i = 0; i < teamMembers.length; i++) {
        const member = teamMembers[i];
        if (!member.name || !member.email || !member.phone || !member.college || !member.year) {
          return res.status(400).json({
            success: false,
            message: `Missing required fields for team member ${i + 1}`
          });
        }

        if (!validator.isEmail(member.email)) {
          return res.status(400).json({
            success: false,
            message: `Invalid email format for team member ${i + 1}`
          });
        }
      }
    }

    // Check for duplicate registration (same email for same event)
    const existingRegistration = await Registration.findOne({
      eventId: eventId,
      'teamLeader.email': teamLeader.email.toLowerCase()
    });

    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: 'You have already registered for this event'
      });
    }

    // Create registration
    const registration = new Registration({
      eventId,
      eventTitle: event.title,
      eventCategory: event.category,
      maxTeamMembers: event.maxTeamMembers,
      teamName: event.maxTeamMembers > 1 ? teamName : undefined,
      teamLeader: {
        name: teamLeader.name.trim(),
        email: teamLeader.email.toLowerCase().trim(),
        phone: teamLeader.phone.trim(),
        college: teamLeader.college.trim(),
        year: teamLeader.year
      },
      teamMembers: event.maxTeamMembers > 1 ? teamMembers.map(member => ({
        name: member.name.trim(),
        email: member.email.toLowerCase().trim(),
        phone: member.phone.trim(),
        college: member.college.trim(),
        year: member.year
      })) : []
    });

    await registration.save();

    // Update event registration count
    await Event.updateOne(
      { id: eventId },
      { $inc: { currentRegistrations: 1 } }
    );

    // Dispatch automated confirmation email with PDF guide in the background
    await sendConfirmationEmail(registration, event);

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      data: {
        registrationCode: registration.registrationCode,
        eventTitle: event.title,
        teamName: registration.teamName,
        teamLeader: registration.teamLeader.name,
        registrationDate: registration.registrationDate
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during registration'
    });
  }
});

// GET /api/registrations/:code - Get registration details by code
router.get('/:code', async (req, res) => {
  try {
    const { code } = req.params;

    const registration = await Registration.findOne({ registrationCode: code })
      .populate('eventId', 'title date category');

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    res.json({
      success: true,
      data: registration
    });

  } catch (error) {
    console.error('Get registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// GET /api/registrations - Get all registrations (admin)
router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.find({})
      .sort({ registrationDate: -1 });

    res.json({
      success: true,
      count: registrations.length,
      data: registrations
    });

  } catch (error) {
    console.error('Get registrations error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// PUT /api/registrations/:code - Update registration status
router.put('/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const { status } = req.body;

    if (!['registered', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const registration = await Registration.findOneAndUpdate(
      { registrationCode: code },
      { status },
      { new: true }
    );

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    res.json({
      success: true,
      message: 'Registration status updated successfully',
      data: registration
    });

  } catch (error) {
    console.error('Update registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
