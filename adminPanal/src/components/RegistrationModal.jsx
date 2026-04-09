import React from 'react';

const RegistrationModal = ({ registration, onClose, onUpdateStatus }) => {
  if (!registration) return null;

  const handleStatusUpdate = (newStatus) => {
    onUpdateStatus(registration.id, newStatus);
    onClose();
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Pending': 'badge badge-warning',
      'Approved': 'badge badge-success',
      'Rejected': 'badge badge-danger',
    };
    
    return <span className={statusClasses[status] || 'badge badge-warning'}>{status}</span>;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Registration Details</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm">Reference ID</p>
              <p className="text-white font-medium">{registration.id}</p>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">Status</p>
              <div className="mt-1">
                {getStatusBadge(registration.status)}
              </div>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">Team Leader</p>
              <p className="text-white font-medium">{registration.leaderName}</p>
              <p className="text-gray-400 text-sm">{registration.email}</p>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">College</p>
              <p className="text-white font-medium">{registration.college}</p>
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm">Event</p>
              <p className="text-white font-medium">{registration.eventName}</p>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">Team Size</p>
              <p className="text-white font-medium">{registration.teamSize} members</p>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">Registration Date</p>
              <p className="text-white font-medium">{new Date().toLocaleDateString()}</p>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">Last Updated</p>
              <p className="text-white font-medium">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button 
            onClick={() => handleStatusUpdate('Approved')}
            className="btn btn-success flex-1"
            disabled={registration.status === 'Approved'}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Approve
          </button>
          <button 
            onClick={() => handleStatusUpdate('Rejected')}
            className="btn btn-danger flex-1"
            disabled={registration.status === 'Rejected'}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
            Reject
          </button>
          <button className="btn btn-secondary flex-1">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            Request Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;
