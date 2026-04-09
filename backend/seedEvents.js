const mongoose = require('mongoose');
const Event = require('./models/Event');
require('dotenv').config();

// Connection options with longer timeout
const mongooseOptions = {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000
};

// Sample events data matching frontend
const events = [
  {
    id: '1',
    title: 'Prompting Championship',
    description: 'Master the art of AI prompting and compete with the best minds in creative AI interactions',
    date: 'May 1, 2026',
    category: 'Prompting',
    maxTeamMembers: 1,
    rules: [
      'Individual participation only',
      '3 rounds: Creative, Technical, and Problem-solving prompts',
      'Time limit: 15 minutes per prompt',
      'Judging based on creativity, accuracy, and efficiency',
      'AI tools and platforms provided'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 50
  },
  {
    id: '2',
    title: 'Gaming Arena',
    description: 'Battle it out in the ultimate gaming tournament across multiple popular titles',
    date: 'May 1-2, 2026',
    category: 'Gaming',
    maxTeamMembers: 4,
    rules: [
      'Solo and team categories available',
      'Games: BGMI, FIFA, Valorant, and NFS',
      'Bring your own controllers/headsets',
      'Fair play and anti-cheat policies strictly enforced',
      'Prize pool: INR 50,000'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 100
  },
  {
    id: '3',
    title: 'Robo Wars',
    description: 'Design and command robots to compete in intense combat and obstacle challenges',
    date: 'May 2, 2026',
    category: 'Robotics',
    maxTeamMembers: 3,
    rules: [
      'Maximum robot weight: 15kg',
      'Pre-built and on-site assembly both allowed',
      'Safety inspection mandatory before competition',
      '3 rounds: Combat, Maze navigation, and Task completion',
      'Destruction rules and safety protocols apply'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 30
  },
  {
    id: '4',
    title: 'Tech Quiz Challenge',
    description: 'Test your knowledge across technology, science, and general awareness in this intense quiz competition',
    date: 'May 1, 2026',
    category: 'Quiz/Puzzle',
    maxTeamMembers: 3,
    rules: [
      'Teams of 2-3 participants',
      'Multiple rounds: Prelims, Semi-finals, and Finals',
      'Topics: Technology, Science, Current Affairs, and Logic',
      'Audio-visual rounds included',
      'Negative marking for wrong answers in final round'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 60
  },
  {
    id: '5',
    title: 'CAD Design Master',
    description: 'Showcase your engineering design skills in this comprehensive CAD modeling competition',
    date: 'May 2, 2026',
    category: 'Cad-Design',
    maxTeamMembers: 1,
    rules: [
      'Individual participation',
      'Software: AutoCAD, SolidWorks, and Fusion 360 provided',
      'Design challenge revealed on-site',
      '4-hour time limit including rendering',
      'Judging based on creativity, accuracy, and presentation'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 40
  },
  {
    id: '6',
    title: 'Project Showcase',
    description: 'Present your innovative projects and ideas to a panel of expert judges and industry leaders',
    date: 'May 1-2, 2026',
    category: 'Model & Project presentation',
    maxTeamMembers: 4,
    rules: [
      'Individual or team participation (max 4 members)',
      '10-minute presentation followed by Q&A',
      'Working models preferred over presentations only',
      'Projects should be innovative and technically sound',
      'Demo setup and poster presentation required'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 50
  },
  {
    id: '7',
    title: 'Tech Debate Championship',
    description: 'Engage in intellectual battles on contemporary technology topics and ethical dilemmas',
    date: 'May 2, 2026',
    category: 'Debate',
    maxTeamMembers: 2,
    rules: [
      'Teams of 2 participants',
      'Topics revealed 30 minutes before debate',
      'Format: Parliamentary style with rebuttal rounds',
      'Judging based on content, delivery, and rebuttal skills',
      'Time limits strictly enforced'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 40
  },
  {
    id: '8',
    title: 'Photography Contest',
    description: 'Capture the essence of technology and innovation through your lens in this visual storytelling competition',
    date: 'May 1, 2026',
    category: 'Photography',
    maxTeamMembers: 1,
    rules: [
      'Individual participation',
      'Theme: "Technology in Daily Life"',
      'Both mobile and DSLR cameras allowed',
      'Basic editing permitted, no heavy manipulation',
      'Submission on-site with metadata intact'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 60
  },
  {
    id: '9',
    title: 'Idea Pitching Arena',
    description: 'Pitch your groundbreaking ideas to potential investors and mentors in this startup-style competition',
    date: 'May 2, 2026',
    category: 'IDEA PITCHING',
    maxTeamMembers: 3,
    rules: [
      'Individual or team participation (max 3 members)',
      '5-minute pitch followed by 3-minute Q&A',
      'Business model and market analysis required',
      'Prototype or MVP preferred but not mandatory',
      'Judging by industry experts and investors'
    ],
    registrationDeadline: new Date('2026-04-30T23:59:59'),
    maxRegistrations: 45
  }
];

async function seedEvents() {
  try {
    // Connect to MongoDB with custom options
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://username:password@cluster.mongodb.net/gadget-o-maniacs?retryWrites=true&w=majority', mongooseOptions);
    console.log('✅ Connected to MongoDB for seeding');

    // Clear existing events
    await Event.deleteMany({});
    console.log('Cleared existing events');

    // Insert new events
    await Event.insertMany(events);
    console.log(`✅ Successfully seeded ${events.length} events`);

    console.log('📋 Seeded Events:');
    events.forEach(event => {
      console.log(`   - ${event.title} (${event.category})`);
    });

  } catch (error) {
    console.error('❌ Error seeding events:', error);
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close();
      console.log('🔌 MongoDB connection closed');
    }
  }
}

seedEvents();
