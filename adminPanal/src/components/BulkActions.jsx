import React from 'react';

const BulkActions = ({ selectedIds, onApprove, onReject, onClearSelection }) => {
  const count = selectedIds.length;

  if (count === 0) {
    return null;
  }

  return (
    <div className="card mb-4 border-l-4 border-blue-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-blue-400 font-medium">
            {count} {count === 1 ? 'registration' : 'registrations'} selected
          </span>
          <button 
            onClick={onClearSelection}
            className="text-gray-400 hover:text-white text-sm transition-colors"
          >
            Clear selection
          </button>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => onApprove(selectedIds)}
            className="btn btn-success text-sm px-4 py-2"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Approve All
          </button>
          <button 
            onClick={() => onReject(selectedIds)}
            className="btn btn-danger text-sm px-4 py-2"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
            Reject All
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;
