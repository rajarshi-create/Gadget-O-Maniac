import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { Event } from '../types';

const EventsPage: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const navigate = useNavigate();

  // GADGET-O-MANIACS 2K26 Events
  const events: Event[] = [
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    }
  ];

  
  const handleRules = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (event) {
      setSelectedEvent(event);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark py-12 px-4">
      {/* Back to Home Button */}
      <div className="absolute top-6 left-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center justify-center bg-gradient-card border border-cyan-500/30 text-off-white w-12 h-12 rounded-lg font-semibold hover:border-cyan-500/60 hover:bg-cyan-500/10 transition-all duration-200 shadow-lg hover:shadow-cyan-500/20"
          title="Back to Home"
        >
          <span className="text-xl">←</span>
        </button>
      </div>

      {/* Header */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center space-x-2 mb-6">
          <div className="h-px bg-gradient-button w-32"></div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-button bg-clip-text text-transparent">
            GADGET MANIACS 2K26
          </h1>
          <div className="h-px bg-gradient-button w-32"></div>
        </div>
        <p className="text-xl text-accent-cyan font-semibold">
          Explore our events and register to participate!
        </p>
      </div>

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onRegister={() => {}} // Empty function since we use navigation
              onRules={handleRules}
            />
          ))}
        </div>
      </div>

      {/* Rules Modal */}
      {selectedEvent && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedEvent(null)}
        >
          <div 
            className="bg-gradient-card border border-cyan-500/30 rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-off-white mb-2">{selectedEvent.title}</h2>
                <p className="text-muted-gray">{selectedEvent.description}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-accent-cyan text-sm">📅 {selectedEvent.date}</span>
                  <span className="text-accent-cyan text-sm">👥 {selectedEvent.maxTeamMembers === 1 ? 'Individual' : `Team of ${selectedEvent.maxTeamMembers}`}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="text-muted-gray hover:text-off-white text-2xl leading-none"
              >
                ×
              </button>
            </div>
            
            <div className="mb-6">
              <p className="text-muted-gray mb-4">
                <span className="font-semibold text-accent-cyan">Category:</span> {selectedEvent.category}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-off-white mb-4">Rules & Guidelines</h3>
              <ul className="space-y-2">
                {selectedEvent.rules.map((rule, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-accent-cyan mr-3">•</span>
                    <span className="text-muted-gray">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setSelectedEvent(null)}
                className="bg-gradient-button text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsPage;
