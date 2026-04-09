import React from 'react';

const EventsTable = ({ data, onRowClick }) => {
  const getStatusBadge = (status) => {
    const statusStyles = {
      'Pending': 'status-indicator status-pending',
      'Approved': 'status-indicator status-approved',
      'Rejected': 'status-indicator status-rejected',
    };
    
    return (
      <span className={statusStyles[status] || 'status-indicator status-pending'}>
        <span className={`w-2 h-2 rounded-full ${
          status === 'Pending' ? 'bg-yellow-500' :
          status === 'Approved' ? 'bg-green-500' :
          status === 'Rejected' ? 'bg-red-500' : 'bg-gray-500'
        }`}></span>
        {status}
      </span>
    );
  };

  return (
    <div className="table-container">
      {/* 1. Added this wrapper div to enable horizontal scrolling */}
      <div className="overflow-x-auto w-full pb-2"> 
        {/* 2. Added min-w-[1000px] and whitespace-nowrap to prevent squishing */}
        <table className="table w-full min-w-96 whitespace-nowrap">
          <thead>
            <tr>
              <th>Reference ID</th>
              <th>Team Leader</th>
              <th>College</th>
              <th>Event</th>
              <th>Team Size</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((registration) => (
                <tr 
                  key={registration.id} 
                  onClick={() => onRowClick(registration)}
                  className="hover-lift cursor-pointer"
                >
                  <td className="font-medium text-primary">{registration.id}</td>
                  <td>
                    <div>
                      <div className="font-medium">{registration.leaderName}</div>
                      <div className="text-xs text-gray-400">{registration.email}</div>
                    </div>
                  </td>
                  <td>
                    {/* Adjusted max-width to give the college name more breathing room */}
                    <div className="max-w-64 truncate" title={registration.college}>
                      {registration.college}
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-success">{registration.eventName}</span>
                  </td>
                  <td>
                    <span className="text-sm">{registration.teamSize} members</span>
                  </td>
                  <td>
                    {getStatusBadge(registration.status)}
                  </td>
                  <td className="text-right">
                    <button 
                      className="btn btn-primary text-xs px-3 py-1.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRowClick(registration);
                      }}
                    >
                      View Details
                      <svg className="w-3 h-3 ml-1.5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-8">
                  <div className="flex flex-col items-center">
                    <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    <p className="text-gray-400">No registrations found</p>
                    <p className="text-gray-500 text-sm mt-1">Try adjusting your search or filter criteria</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EventsTable;