import React from 'react';

const HeaderControls = ({ searchQuery, setSearchQuery, eventFilter, setEventFilter }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
      {/* Left Side: Event Filter Dropdown */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full lg:w-auto">
        <label className="text-sm font-semibold text-gray-300 whitespace-nowrap">Filter by Event:</label>
        <select
          value={eventFilter}
          onChange={(e) => setEventFilter(e.target.value)}
          className="form-control h-12 w-full sm:w-72 bg-white/5 border-white/20 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="All">All Events</option>
          <option value="Prompting">Prompting</option>
          <option value="Gaming">Gaming</option>
          <option value="Robotics">Robotics</option>
          <option value="Quiz/Puzzle">Quiz/Puzzle</option>
          <option value="Cad-Design">Cad-Design</option>
          <option value="Model & Project presentation">Model & Project presentation</option>
          <option value="Debate">Debate</option>
          <option value="Photography">Photography</option>
          <option value="IDEA PITCHING">IDEA PITCHING</option>
        </select>
      </div>

      {/* Right Side: Search Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full lg:w-auto">
        <div className="relative w-full sm:w-96">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </span>
          
          <input
            type="text"
            placeholder="Search by Reference ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-control h-12 pl-12 pr-4 bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <button className="btn btn-primary w-full sm:w-auto h-12 px-6 bg-gradient-button shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
          <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <span className="font-medium">Search</span>
        </button>
      </div>
    </div>
  );
};

export default HeaderControls;