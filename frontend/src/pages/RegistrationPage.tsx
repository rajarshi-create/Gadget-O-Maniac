import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Event } from '../types';
import ApiService from '../services/api';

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

const RegistrationPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const event = location.state?.event as Event;

  const [registrationData, setRegistrationData] = useState<RegistrationData>({
    eventId: event?.id || '',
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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [registrationResult, setRegistrationResult] = useState<any>(null);

  const totalSteps = event?.maxTeamMembers && event.maxTeamMembers > 1 ? 2 : 1;

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-off-white mb-4">Event Not Found</h1>
          <p className="text-muted-gray mb-8">Please go back and select an event to register.</p>
          <button
            onClick={() => navigate('/events')}
            className="bg-gradient-button text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await ApiService.submitRegistration(registrationData);
      
      if (result.success) {
        setRegistrationResult(result.data);
        setIsSubmitted(true);
      } else {
        alert(`Registration failed: ${result.message}`);
      }
    } catch (error) {
      alert(`Registration error: ${(error as Error).message}`);
    }
  };

  const addTeamMember = () => {
    if (registrationData.teamMembers.length < (event.maxTeamMembers - 1)) {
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

  if (isSubmitted && registrationResult) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <div className="w-20 h-20 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">?</span>
          </div>
          <h1 className="text-4xl font-bold text-off-white mb-4">Registration Successful!</h1>
          <p className="text-xl text-muted-gray mb-2">
            Thank you for registering for <span className="text-accent-cyan font-semibold">{event.title}</span>
          </p>
          
          {/* Registration Code Display */}
          <div className="bg-gradient-card border border-cyan-500/30 rounded-xl p-6 mb-6">
            <p className="text-sm text-muted-gray mb-2">Your Unique Registration Code</p>
            <div className="text-3xl font-bold text-accent-cyan font-mono tracking-wider">
              {registrationResult.registrationCode}
            </div>
            <p className="text-xs text-muted-gray mt-2">Please save this code for future reference</p>
          </div>

          {/* Registration Details */}
          <div className="text-left bg-dark-slate border border-cyan-500/30 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-off-white mb-4">Registration Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-gray">Event:</span>
                <span className="text-off-white font-semibold">{registrationResult.eventTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-gray">Team/Participant:</span>
                <span className="text-off-white font-semibold">{registrationResult.teamName || registrationResult.teamLeader}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-gray">Registration Date:</span>
                <span className="text-off-white">{new Date(registrationResult.registrationDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate('/events')}
              className="bg-gradient-card border border-cyan-500/30 text-off-white px-6 py-3 rounded-lg font-semibold hover:border-cyan-500/60 transition-all"
            >
              Browse More Events
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-button text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-dark py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <button
            onClick={() => navigate('/events')}
            className="inline-flex items-center text-accent-cyan hover:text-cyan-400 mb-6 transition-colors"
          >
            <span className="mr-2">?</span>
            Back to Events
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-off-white mb-4">
            Register for {event.title}
          </h1>
          <p className="text-xl text-muted-gray mb-6">{event.description}</p>
          <div className="flex items-center justify-center space-x-6">
            <span className="text-accent-cyan font-semibold">? {event.date}</span>
            <span className="text-accent-cyan font-semibold">? {event.maxTeamMembers === 1 ? 'Individual' : `Team of ${event.maxTeamMembers}`}</span>
          </div>
        </div>

        {/* Progress Indicator */}
        {event.maxTeamMembers > 1 && (
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                currentStep >= 1 ? 'bg-gradient-accent text-white shadow-lg shadow-cyan-500/25' : 'bg-gray-600 text-gray-400'
              }`}>
                1
              </div>
              <div className={`w-20 h-1 transition-all ${currentStep >= 2 ? 'bg-gradient-accent' : 'bg-gray-600'}`}></div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                currentStep >= 2 ? 'bg-gradient-accent text-white shadow-lg shadow-cyan-500/25' : 'bg-gray-600 text-gray-400'
              }`}>
                2
              </div>
            </div>
          </div>
        )}

        {/* Registration Form */}
        <div className="bg-gradient-card border border-cyan-500/30 rounded-2xl p-8 shadow-xl">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Team Leader Information */}
            {(currentStep === 1 || event.maxTeamMembers === 1) && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-off-white mb-6">
                    {event.maxTeamMembers === 1 ? 'Personal Information' : 'Team Leader Information'}
                  </h2>
                </div>
                
                {event.maxTeamMembers > 1 && (
                  <div>
                    <label className="block text-sm font-medium text-muted-gray mb-2">Team Name</label>
                    <input
                      type="text"
                      required
                      value={registrationData.teamName}
                      onChange={(e) => setRegistrationData(prev => ({ ...prev, teamName: e.target.value }))}
                      className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      placeholder="Enter your team name"
                    />
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-muted-gray mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={registrationData.teamLeader.name}
                      onChange={(e) => handleTeamLeaderChange('name', e.target.value)}
                      className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-gray mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={registrationData.teamLeader.email}
                      onChange={(e) => handleTeamLeaderChange('email', e.target.value)}
                      className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-gray mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={registrationData.teamLeader.phone}
                      onChange={(e) => handleTeamLeaderChange('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      placeholder="+91 9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-gray mb-2">College Name *</label>
                    <input
                      type="text"
                      required
                      value={registrationData.teamLeader.college}
                      onChange={(e) => handleTeamLeaderChange('college', e.target.value)}
                      className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      placeholder="Your College Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-gray mb-2">Year of Study *</label>
                    <select
                      required
                      value={registrationData.teamLeader.year}
                      onChange={(e) => handleTeamLeaderChange('year', e.target.value)}
                      className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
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
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-off-white">Team Members</h2>
                  {registrationData.teamMembers.length < (event.maxTeamMembers - 1) && (
                    <button
                      type="button"
                      onClick={addTeamMember}
                      className="bg-gradient-accent text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg transition-all"
                    >
                      + Add Team Member
                    </button>
                  )}
                </div>

                {registrationData.teamMembers.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-cyan-500/30 rounded-xl">
                    <p className="text-muted-gray mb-6 text-lg">No team members added yet</p>
                    <button
                      type="button"
                      onClick={addTeamMember}
                      className="bg-gradient-accent text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      + Add First Team Member
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {registrationData.teamMembers.map((member, index) => (
                      <div key={index} className="bg-dark-slate border border-cyan-500/30 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-6">
                          <h3 className="text-xl font-semibold text-off-white">Team Member {index + 1}</h3>
                          <button
                            type="button"
                            onClick={() => removeTeamMember(index)}
                            className="text-red-400 hover:text-red-300 text-sm font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-muted-gray mb-2">Full Name *</label>
                            <input
                              type="text"
                              required
                              value={member.name}
                              onChange={(e) => handleTeamMemberChange(index, 'name', e.target.value)}
                              className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                              placeholder="Team member name"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-muted-gray mb-2">Email Address *</label>
                            <input
                              type="email"
                              required
                              value={member.email}
                              onChange={(e) => handleTeamMemberChange(index, 'email', e.target.value)}
                              className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                              placeholder="member@example.com"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-muted-gray mb-2">Phone Number *</label>
                            <input
                              type="tel"
                              required
                              value={member.phone}
                              onChange={(e) => handleTeamMemberChange(index, 'phone', e.target.value)}
                              className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                              placeholder="+91 9876543210"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-muted-gray mb-2">College Name *</label>
                            <input
                              type="text"
                              required
                              value={member.college}
                              onChange={(e) => handleTeamMemberChange(index, 'college', e.target.value)}
                              className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                              placeholder="College name"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-muted-gray mb-2">Year of Study *</label>
                            <select
                              required
                              value={member.year}
                              onChange={(e) => handleTeamMemberChange(index, 'year', e.target.value)}
                              className="w-full px-4 py-3 bg-dark-slate border border-cyan-500/30 rounded-lg text-off-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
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
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-cyan-500/20">
              <div>
                {event.maxTeamMembers > 1 && currentStep > 1 && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-6 py-3 border border-cyan-500/30 text-off-white rounded-lg font-semibold hover:bg-cyan-500/10 transition-all"
                  >
                    Previous Step
                  </button>
                )}
              </div>
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => navigate('/events')}
                  className="px-6 py-3 border border-red-500/30 text-red-400 rounded-lg font-semibold hover:bg-red-500/10 transition-all"
                >
                  Cancel
                </button>
                {event.maxTeamMembers > 1 && currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="bg-gradient-button text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                  >
                    Next Step
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-gradient-button text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                  >
                    Submit Registration
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;
