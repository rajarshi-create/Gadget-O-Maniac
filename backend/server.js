const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

// Import routes
const eventsRouter = require('./routes/events');
const registrationsRouter = require('./routes/registrations');

const app = express();
const PORT = process.env.PORT || 5000;

// Database connection options
const mongooseOptions = {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000
};

const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb+srv://username:password@cluster.mongodb.net/gadget-o-maniacs?retryWrites=true&w=majority';
    await mongoose.connect(uri, mongooseOptions);
    console.log('✅ Connected to MongoDB Atlas successfully');
  } catch (error) {
    console.error('❌ MongoDB Atlas connection error. Falling back to In-Memory DB:', error.message);
    const mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri, mongooseOptions);
    console.log('✅ Connected to In-Memory MongoDB successfully');
    
    // Seed events
    const Event = require('./models/Event');
    const existing = await Event.countDocuments();
    if (existing === 0) {
      try {
        const fetch = require('fs');
        const seedCode = fetch.readFileSync('./seedEvents.js', 'utf8');
        const match = seedCode.match(/const events = \[([\s\S]*?)\];/);
        if (match) {
           const eventsArr = eval('[' + match[1] + ']');
           await Event.insertMany(eventsArr);
           console.log('🌱 Seeded In-Memory DB with initial events');
        }
      } catch (e) {
         console.log('Seed Error:', e.message);
      }
    }
  }
};
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'GADGET-O-MANIACS 2K26 Backend API',
    version: '1.0.0',
    endpoints: {
      events: '/api/events',
      registrations: '/api/registrations'
    }
  });
});

app.use('/api/events', eventsRouter);
app.use('/api/registrations', registrationsRouter);

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 GADGET-O-MANIACS 2K26 Backend Server running on port ${PORT}`);
  console.log(`📡 API Base URL: http://localhost:${PORT}`);
  console.log(`🗄️ MongoDB Connected`);
});
