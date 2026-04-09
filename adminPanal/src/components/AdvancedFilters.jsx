import React, { useState } from 'react';

const AdvancedFilters = ({ filters, onFiltersChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      status: 'All',
      dateRange: 'all',
      teamSize: 'all'
    });
    setIsExpanded(false);
  };

  const activeFiltersCount = Object.values(filters).filter(value => 
    value !== 'All' && value !== 'all'
  ).length;

  return (
    <div className="card mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Advanced Filters</h3>
        <div className="flex items-center gap-3">
          {activeFiltersCount > 0 && (
            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
              {activeFiltersCount} active
            </span>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg 
              className={`w-5 h-5 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
            <select
              value={filters.status || 'All'}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="form-control w-full"
            >
              <option value="All">All Status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Registration Date</label>
            <select
              value={filters.dateRange || 'all'}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
              className="form-control w-full"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Team Size</label>
            <select
              value={filters.teamSize || 'all'}
              onChange={(e) => handleFilterChange('teamSize', e.target.value)}
              className="form-control w-full"
            >
              <option value="all">All Sizes</option>
              <option value="1">1 Member</option>
              <option value="2">2 Members</option>
              <option value="3">3 Members</option>
              <option value="4">4 Members</option>
              <option value="5+">5+ Members</option>
            </select>
          </div>
        </div>
      )}

      {activeFiltersCount > 0 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
          <div className="flex flex-wrap gap-2">
            {filters.status !== 'All' && filters.status && (
              <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">
                Status: {filters.status}
              </span>
            )}
            {filters.dateRange !== 'all' && filters.dateRange && (
              <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">
                Date: {filters.dateRange}
              </span>
            )}
            {filters.teamSize !== 'all' && filters.teamSize && (
              <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">
                Size: {filters.teamSize}
              </span>
            )}
          </div>
          <button
            onClick={clearFilters}
            className="text-gray-400 hover:text-white text-sm transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default AdvancedFilters;
