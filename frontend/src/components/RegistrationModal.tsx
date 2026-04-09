import React, { useState } from 'react';
import { Event } from '../types';

interface RegistrationModalProps {
  event: Event;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (registrationData: RegistrationData) => void;
}

interface RegistrationData {
  eventId: string;
  teamName: string;
  teamLeader: {
    name: string;
    email: string;
    phone: string;
    college: string;
    year: string;
  };
  teamMembers: Array<{
    name: string;
    email: string;
    phone: string;
    college: string;
    year: string;
  }>;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ event, isOpen, onClose, onSubmit }) => {
  const [registrationData, setRegistrationData] = useState<RegistrationData>({
    eventId: event.id,
    teamName: '',
    teamLeader: {
      name: '',
      email: '',
      phone: '',
      college: '',
      year: ''
    },
    teamMembers: []
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = event.maxTeamMembers > 1 ? 2 : 1;

  const handleTeamLeaderChange = (field: string, value: string) => {
    setRegistrationData(prev => ({
      ...prev,
      teamLeader: {
        ...prev.teamLeader,
        [field]: value
      }
    }));
  };

  const handleTeamMemberChange = (index: number, field: string, value: string) => {
    const newTeamMembers = [...registrationData.teamMembers];
    if (!newTeamMembers[index]) {
      newTeamMembers[index] = { name: '', email: '', phone: '', college: '', year: '' };
    }
    newTeamMembers[index] = {
      ...newTeamMembers[index],
      [field]: value
    };
    setRegistrationData(prev => ({
      ...prev,
      teamMembers: newTeamMembers
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(registrationData);
    onClose();
  };

  const addTeamMember = () => {
    if (registrationData.teamMembers.length < event.maxTeamMembers - 1) {
      setRegistrationData(prev => ({
        ...prev,
        teamMembers: [...prev.teamMembers, { name: '', email: '', phone: '', college: '', year: '' }]
      }));
    }
  };

  const removeTeamMember = (index: number) => {
    setRegistrationData(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.filter((_, i) => i !== index)
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-card border border-cyan-500/30 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-off-white mb-2">Register for {event.title}</h2>
            <p className="text-muted-gray">{event.description}</p>
            <div className="flex items-center space-x-4 mt-2">
              <span className="text-accent-cyan text-sm">? {event.date}</span>
              <span className="text-accent-cyan text-sm">? {event.maxTeamMembers === 1 ? 'Individual' : `Team of ${event.maxTeamMembers}`}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-muted-gray hover:text-off-white text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Progress Indicator */}
        {event.maxTeamMembers > 1 && (
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                currentStep >= 1 ? 'bg-gradient-accent text-white' : 'bg-gray-600 text-gray-400'
              }`}>
                1
              </div>
              <div className={`w-16 h-1 ${currentStep >= 2 ? 'bg-gradient-accent' : 'bg-gray-600'}`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                currentStep >= 2 ? 'bg-gradient-accent text-white' : 'bg-gray-600 text-gray-400'
              }`}>
                2
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Step 1: Team Leader Information */}
          {(currentStep === 1 || event.maxTeamMembers === 1) && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-off-white mb-4">
                {event.maxTeamMembers === 1 ? 'Personal Information' : 'Team Leader Information'}
              </h3>
              
              {event.maxTeamMembers > 1 && (
                <div>
                  <label className="block text-sm font-medium text-muted-gray mb-2">Team Name</label>
                  <input
                    type="text"
                    required
                    value={registrationData.teamName}
                    onChange={(e) => setRegistrationData(prev => ({ ...prev, teamName: e.target.value }))}
                    className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                    placeholder="Enter your team name"
                  />
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-gray mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={registrationData.teamLeader.name}
                    onChange={(e) => handleTeamLeaderChange('name', e.target.value)}
                    className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-gray mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={registrationData.teamLeader.email}
                    onChange={(e) => handleTeamLeaderChange('email', e.target.value)}
                    className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-gray mb-2">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={registrationData.teamLeader.phone}
                    onChange={(e) => handleTeamLeaderChange('phone', e.target.value)}
                    className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                    placeholder="+91 9876543210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-gray mb-2">College Name</label>
                  <input
                    type="text"
                    required
                    value={registrationData.teamLeader.college}
                    onChange={(e) => handleTeamLeaderChange('college', e.target.value)}
                    className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                    placeholder="Your College Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-gray mb-2">Year of Study</label>
                  <select
                    required
                    value={registrationData.teamLeader.year}
                    onChange={(e) => handleTeamLeaderChange('year', e.target.value)}
                    className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                  >
                    <option value="">Select Year</option>
                    <option value="1st">1st Year</option>
                    <option value="2nd">2nd Year</option>
                    <option value="3rd">3rd Year</option>
                    <option value="4th">4th Year</option>
                    <option value="5th">5th Year</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Team Members */}
          {currentStep === 2 && event.maxTeamMembers > 1 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-off-white">Team Members</h3>
                {registrationData.teamMembers.length < event.maxTeamMembers - 1 && (
                  <button
                    type="button"
                    onClick={addTeamMember}
                    className="bg-gradient-accent text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg transition-all"
                  >
                    + Add Team Member
                  </button>
                )}
              </div>

              {registrationData.teamMembers.length === 0 && (
                <div className="text-center py-8 border-2 border-dashed border-cyan-500/30 rounded-lg">
                  <p className="text-muted-gray mb-4">No team members added yet</p>
                  <button
                    type="button"
                    onClick={addTeamMember}
                    className="bg-gradient-accent text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    + Add First Team Member
                  </button>
                </div>
              )}

              {registrationData.teamMembers.map((member, index) => (
                <div key={index} className="bg-dark-slate border border-cyan-500/30 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold text-off-white">Team Member {index + 1}</h4>
                    <button
                      type="button"
                      onClick={() => removeTeamMember(index)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-muted-gray mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        value={member.name}
                        onChange={(e) => handleTeamMemberChange(index, 'name', e.target.value)}
                        className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                        placeholder="Team member name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-gray mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={member.email}
                        onChange={(e) => handleTeamMemberChange(index, 'email', e.target.value)}
                        className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                        placeholder="member@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-gray mb-2">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={member.phone}
                        onChange={(e) => handleTeamMemberChange(index, 'phone', e.target.value)}
                        className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                        placeholder="+91 9876543210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-gray mb-2">College Name</label>
                      <input
                        type="text"
                        required
                        value={member.college}
                        onChange={(e) => handleTeamMemberChange(index, 'college', e.target.value)}
                        className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                        placeholder="College name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-gray mb-2">Year of Study</label>
                      <select
                        required
                        value={member.year}
                        onChange={(e) => handleTeamMemberChange(index, 'year', e.target.value)}
                        className="w-full px-4 py-2 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none"
                      >
                        <option value="">Select Year</option>
                        <option value="1st">1st Year</option>
                        <option value="2nd">2nd Year</option>
                        <option value="3rd">3rd Year</option>
                        <option value="4th">4th Year</option>
                        <option value="5th">5th Year</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between items-center mt-8">
            <div>
              {event.maxTeamMembers > 1 && currentStep > 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="px-6 py-2 border border-cyan-500/30 text-off-white rounded-lg font-semibold hover:bg-cyan-500/10 transition-all"
                >
                  Previous
                </button>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-red-500/30 text-red-400 rounded-lg font-semibold hover:bg-red-500/10 transition-all"
              >
                Cancel
              </button>
              {event.maxTeamMembers > 1 && currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="bg-gradient-button text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="bg-gradient-button text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                >
                  Submit Registration
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegistrationModal;
