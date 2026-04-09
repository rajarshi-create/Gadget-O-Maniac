const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// GET /api/events - Get all active events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({ isActive: true })
      .sort({ date: 1 });

    res.json({
      success: true,
      count: events.length,
      data: events
    });

  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// GET /api/events/:id - Get specific event
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findOne({ id, isActive: true });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      data: event
    });

  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// POST /api/events - Create new event (admin)
router.post('/', async (req, res) => {
  try {
    const {
      id,
      title,
      description,
      date,
      category,
      maxTeamMembers,
      rules,
      registrationDeadline,
      maxRegistrations
    } = req.body;

    // Validate required fields
    if (!id || !title || !description || !date || !category || !maxTeamMembers || !rules || !registrationDeadline) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // Check if event ID already exists
    const existingEvent = await Event.findOne({ id });
    if (existingEvent) {
      return res.status(400).json({
        success: false,
        message: 'Event ID already exists'
      });
    }

    const event = new Event({
      id,
      title,
      description,
      date,
      category,
      maxTeamMembers,
      rules,
      registrationDeadline: new Date(registrationDeadline),
      maxRegistrations: maxRegistrations || null
    });

    await event.save();

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event
    });

  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// PUT /api/events/:id - Update event (admin)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const event = await Event.findOneAndUpdate(
      { id },
      updates,
      { new: true, runValidators: true }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      message: 'Event updated successfully',
      data: event
    });

  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// DELETE /api/events/:id - Delete event (admin)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findOneAndUpdate(
      { id },
      { isActive: false },
      { new: true }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      message: 'Event deactivated successfully'
    });

  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
