import React from 'react';
import { Event } from '../types';
import { useNavigate } from 'react-router-dom';

interface EventCardProps {
  event: Event;
  onRegister: (eventId: string) => void;
  onRules: (eventId: string) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onRegister, onRules }) => {
  const navigate = useNavigate();
  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Prompting': 'accent-purple',
      'Gaming': 'accent-orange',
      'Robotics': 'accent-cyan',
      'Quiz/Puzzle': 'accent-pink',
      'Cad-Design': 'accent-emerald',
      'Model & Project presentation': 'accent-purple',
      'Debate': 'accent-orange',
      'Photography': 'accent-pink',
      'IDEA PITCHING': 'accent-emerald'
    };
    return colors[category] || 'accent-cyan';
  };

  const categoryColor = getCategoryColor(event.category);

  return (
    <div className="bg-gradient-card border border-cyan-500/30 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/60">
      <div className="mb-6">
        <span className={`inline-block px-3 py-1 bg-${categoryColor}/20 text-${categoryColor} text-xs font-bold rounded-full mb-4 border border-${categoryColor}/30`}>
          {event.category}
        </span>
        <h3 className="text-2xl font-bold text-off-white mb-3">{event.title}</h3>
        <p className="text-muted-gray text-sm mb-4 leading-relaxed">{event.description}</p>
        <div className="flex items-center justify-between text-accent-cyan text-xs font-semibold">
          <div className="flex items-center">
            <span className="mr-2">📅</span>
            <span>{event.date}</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">👥</span>
            <span>{event.maxTeamMembers === 1 ? 'Individual' : `Team of ${event.maxTeamMembers}`}</span>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between space-x-3">
        <button
          onClick={() => onRules(event.id)}
          className="flex-1 bg-gradient-card border border-cyan-500/30 text-off-white px-4 py-3 rounded-lg font-semibold hover:border-cyan-500/60 transition-all duration-200 hover:bg-cyan-500/10"
        >
          RULES
        </button>
        <button
          onClick={() => navigate('/register', { state: { event } })}
          className="flex-1 bg-gradient-button text-white px-4 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200 hover:-translate-y-0.5"
        >
          REGISTER NOW
        </button>
      </div>
    </div>
  );
};

export default EventCard;
