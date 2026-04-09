import React, { useState } from 'react';
import { useRegistrations } from '../hooks/useRegistrations';
import EventsTableEnhanced from './EventsTableEnhanced';
import RegistrationModal from './RegistrationModal';
import AdvancedFilters from './AdvancedFilters';
import Notifications from './Notifications';

const Dashboard = ({ searchQuery, eventFilter }) => {
  const { registrations, loading, updateRegistrationStatus } = useRegistrations();
  
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [advancedFilters, setAdvancedFilters] = useState({
    status: 'All',
    dateRange: 'all',
    teamSize: 'all'
  });

  // Filter registrations based on search and event filter
  const filteredRegistrations = registrations.filter(registration => {
    const matchesSearch = registration.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         registration.leaderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         registration.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEvent = eventFilter === 'All' || registration.eventName === eventFilter;
    return matchesSearch && matchesEvent;
  });

  const handleRowClick = (registration) => {
    console.log('Selected registration:', registration);
  };

  // Calculate statistics
  const stats = {
    total: registrations.length,
    approved: registrations.filter(r => r.status === 'Approved').length,
    pending: registrations.filter(r => r.status === 'Pending').length,
    rejected: registrations.filter(r => r.status === 'Rejected').length
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Notifications Component */}
      <Notifications />
      
      {/* Advanced Filters */}
      <AdvancedFilters 
        filters={advancedFilters}
        onFiltersChange={setAdvancedFilters}
      />
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Registrations</p>
              <p className="text-3xl font-bold text-white mt-1">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Approved</p>
              <p className="text-3xl font-bold text-green-500 mt-1">{stats.approved}</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Pending</p>
              <p className="text-3xl font-bold text-yellow-500 mt-1">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Rejected</p>
              <p className="text-3xl font-bold text-red-500 mt-1">{stats.rejected}</p>
            </div>
            <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Events Table */}
      <div className="card">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-2">Event Registrations</h2>
          <p className="text-gray-400 text-sm">
            Manage and review all event registration submissions
          </p>
        </div>
        
        <EventsTableEnhanced 
          data={filteredRegistrations} 
          onRowClick={setSelectedRegistration}
        />
      </div>

      {/* Registration Modal */}
      {selectedRegistration && (
        <RegistrationModal
          registration={selectedRegistration}
          onClose={() => setSelectedRegistration(null)}
          onUpdateStatus={async (id, status) => {
            const success = await updateRegistrationStatus(id, status);
            if (success) {
              window.showNotification && window.showNotification(`Registration ${id} ${status}`, 'success');
            } else {
              window.showNotification && window.showNotification(`Failed to update ${id}`, 'error');
            }
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
