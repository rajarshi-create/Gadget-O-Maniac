import React, { useState, useEffect, useMemo } from 'react';
import HeaderControls from '../components/HeaderControls';
import EventsTable from '../components/EventsTable';

const AdminDashboard = () => {
  // --- State Management ---
  const [registrations, setRegistrations] = useState([]); 
  const [searchQuery, setSearchQuery] = useState('');
  const [eventFilter, setEventFilter] = useState('All');
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [activeTab, setActiveTab] = useState('registrations');

  // --- Mock Data Fetching ---
  useEffect(() => {
    const fetchMockData = async () => {
      const mockData = [
        { id: 'REF-001', leaderName: 'Snehangshu Pal', college: 'Swami Vivekananda Institute of Science and Technology', eventName: 'Prompting', status: 'Pending', registrationDate: '2024-01-15', teamSize: 3, email: 'snehangshu@example.com', phone: '+91 98765 43210', paymentStatus: 'Pending' },
        { id: 'REF-002', leaderName: 'Rajarshee Sahoo', college: 'Tech University', eventName: 'Gaming', status: 'Pending', registrationDate: '2024-01-16', teamSize: 4, email: 'rajarshee@example.com', phone: '+91 87654 32109', paymentStatus: 'Completed' },
        { id: 'REF-003', leaderName: 'Tuhin Midya', college: 'State College', eventName: 'Robotics', status: 'Approved', registrationDate: '2024-01-14', teamSize: 5, email: 'tuhin@example.com', phone: '+91 76543 21098', paymentStatus: 'Completed' },
        { id: 'REF-004', leaderName: 'Alice Smith', college: 'Global Institute', eventName: 'Quiz/Puzzle', status: 'Pending', registrationDate: '2024-01-17', teamSize: 2, email: 'alice@example.com', phone: '+91 65432 10987', paymentStatus: 'Pending' },
        { id: 'REF-005', leaderName: 'Bob Johnson', college: 'Engineering College', eventName: 'Cad-Design', status: 'Rejected', registrationDate: '2024-01-15', teamSize: 3, email: 'bob@example.com', phone: '+91 54321 09876', paymentStatus: 'Completed' },
        { id: 'REF-006', leaderName: 'Carol Davis', college: 'Science Academy', eventName: 'Model & Project presentation', status: 'Approved', registrationDate: '2024-01-13', teamSize: 4, email: 'carol@example.com', phone: '+91 43210 98765', paymentStatus: 'Completed' },
        { id: 'REF-007', leaderName: 'David Wilson', college: 'Arts Institute', eventName: 'Debate', status: 'Pending', registrationDate: '2024-01-16', teamSize: 2, email: 'david@example.com', phone: '+91 32109 87654', paymentStatus: 'Pending' },
        { id: 'REF-008', leaderName: 'Emma Brown', college: 'Commerce College', eventName: 'Photography', status: 'Pending', registrationDate: '2024-01-17', teamSize: 1, email: 'emma@example.com', phone: '+91 21098 76543', paymentStatus: 'Completed' },
        { id: 'REF-009', leaderName: 'Frank Miller', college: 'Management School', eventName: 'IDEA PITCHING', status: 'Pending', registrationDate: '2024-01-14', teamSize: 3, email: 'frank@example.com', phone: '+91 10987 65432', paymentStatus: 'Pending' },
        { id: 'REF-010', leaderName: 'Grace Lee', college: 'Design Institute', eventName: 'Prompting', status: 'Approved', registrationDate: '2024-01-12', teamSize: 2, email: 'grace@example.com', phone: '+91 09876 54321', paymentStatus: 'Completed' },
        { id: 'REF-011', leaderName: 'Henry Chen', college: 'Business School', eventName: 'Gaming', status: 'Pending', registrationDate: '2024-01-18', teamSize: 4, email: 'henry@example.com', phone: '+91 98765 43210', paymentStatus: 'Pending' },
        { id: 'REF-012', leaderName: 'Isla Martinez', college: 'Medical College', eventName: 'Robotics', status: 'Pending', registrationDate: '2024-01-19', teamSize: 3, email: 'isla@example.com', phone: '+91 87654 32109', paymentStatus: 'Completed' },
      ];
      setRegistrations(mockData);
    };
    fetchMockData();
  }, []);

  // --- Event Registration Stats ---
  const eventRegistrationCounts = useMemo(() => ({
    'Prompting': 12,
    'Gaming': 18,
    'Robotics': 8,
    'Quiz/Puzzle': 15,
    'Cad-Design': 10,
    'Model & Project presentation': 7,
    'Debate': 14,
    'Photography': 9,
    'IDEA PITCHING': 11,
  }), []);

  // --- Search and Filter Logic ---
  const filteredRegistrations = useMemo(() => registrations.filter(reg => {
    const matchesEvent = eventFilter === 'All' || reg.eventName === eventFilter;
    const matchesSearch = reg.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesEvent && matchesSearch;
  }), [registrations, eventFilter, searchQuery]);

  // --- Handlers ---
  const handleAccept = (id) => {
    console.log(`Accepted ${id}`);
    setSelectedRegistration(null); 
  };

  const handleDecline = (id) => {
    console.log(`Declined ${id}`);
    setSelectedRegistration(null); 
  };

  // --- Stats Calculation ---
  const stats = useMemo(() => ({
    total: registrations.length,
    pending: registrations.filter(r => r.status === 'Pending').length,
    approved: registrations.filter(r => r.status === 'Approved').length,
    rejected: registrations.filter(r => r.status === 'Rejected').length,
  }), [registrations]);

  // --- Recent Activity ---
  const recentActivity = [
    { type: 'registration', message: 'New registration received', detail: 'REF-001 - Prompting', time: '2 minutes ago', color: 'bg-green-500' },
    { type: 'approval', message: 'Registration approved', detail: 'REF-003 - Robotics', time: '15 minutes ago', color: 'bg-blue-500' },
    { type: 'update', message: 'Event details updated', detail: 'Gaming competition', time: '1 hour ago', color: 'bg-purple-500' },
    { type: 'system', message: 'System maintenance completed', detail: 'Database optimized', time: '2 hours ago', color: 'bg-yellow-500' },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Admin Dashboard
                  </h1>
                  <p className="text-gray-400 text-base mt-1">Tech Fest Management System</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-4 bg-white/5 rounded-xl px-6 py-3 border border-white/10">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-base text-gray-300 font-medium">System Online</span>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm text-gray-400">Welcome back</p>
                  <p className="text-lg font-semibold text-white">Administrator</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center border-2 border-white/20 shadow-lg">
                  <span className="text-white font-bold text-lg">A</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-black/20 backdrop-blur-lg border-b border-white/10 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              {[
                { id: 'registrations', label: 'Registrations', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', count: stats.pending },
                { id: 'analytics', label: 'Analytics', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
                { id: 'events', label: 'Events', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
                { id: 'settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-8 py-5 font-medium text-base transition-all duration-200 rounded-t-lg ${
                    activeTab === tab.id
                      ? 'text-blue-400 bg-white/10 border-b-2 border-blue-500'
                      : 'text-gray-400 hover:text-gray-300 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={tab.icon}></path>
                    </svg>
                    <span>{tab.label}</span>
                    {tab.count && (
                      <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold">
                        {tab.count}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                </svg>
              </button>
              <button className="p-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-10">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Registrations', value: stats.total, color: 'from-blue-500 to-blue-600', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', trend: '+12%', trendColor: 'text-green-400' },
            { label: 'Pending Approval', value: stats.pending, color: 'from-yellow-500 to-orange-500', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', trend: '+5%', trendColor: 'text-yellow-400' },
            { label: 'Approved', value: stats.approved, color: 'from-green-500 to-green-600', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', trend: '+8%', trendColor: 'text-green-400' },
            { label: 'Total Events', value: '9', color: 'from-purple-500 to-pink-500', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10', trend: 'Active', trendColor: 'text-blue-400' },
          ].map((stat, index) => (
            <div key={index} className="group relative overflow-hidden card hover-lift">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl bg-linear-to-r ${stat.color} flex items-center justify-center shadow-lg`}>
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon}></path>
                    </svg>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-bold text-white block`}>{stat.value}</span>
                    <span className={`text-xs ${stat.trendColor} font-medium`}>{stat.trend}</span>
                  </div>
                </div>
                <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'registrations' && (
              <>
                {/* Header Controls */}
                <div className="card">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-semibold text-white mb-1">Event Registrations</h2>
                      <p className="text-gray-400 text-sm">Manage and review all registration submissions</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-lg border border-white/10">
                        <span className="text-sm text-gray-400">Showing</span>
                        <span className="badge badge-success">{filteredRegistrations.length}</span>
                        <span className="text-sm text-gray-400">of {stats.total}</span>
                      </div>
                      <button className="btn btn-primary">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                        </svg>
                        Export
                      </button>
                    </div>
                  </div>
                  
                  <HeaderControls 
                    searchQuery={searchQuery} 
                    setSearchQuery={setSearchQuery} 
                    eventFilter={eventFilter}
                    setEventFilter={setEventFilter}
                  /> 
                </div>

                {/* Table Section */}
                <div className="card">
                  <EventsTable 
                    data={filteredRegistrations} 
                    onRowClick={(reg) => setSelectedRegistration(reg)} 
                  />
                </div>
              </>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="card">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-white">Registration Trends</h3>
                      <select className="form-control text-sm w-auto">
                        <option>Last 7 days</option>
                        <option>Last 30 days</option>
                        <option>Last 3 months</option>
                      </select>
                    </div>
                    <div className="h-80 flex items-center justify-center border-2 border-dashed border-gray-600 rounded-lg">
                      <div className="text-center">
                        <svg className="w-16 h-16 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                        <p className="text-gray-400">Analytics Chart Placeholder</p>
                        <p className="text-gray-500 text-sm mt-2">Chart visualization will be displayed here</p>
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-white">Event Distribution</h3>
                      <button className="text-sm text-blue-400 hover:text-blue-300">View Details</button>
                    </div>
                    <div className="h-80 flex items-center justify-center border-2 border-dashed border-gray-600 rounded-lg">
                      <div className="text-center">
                        <svg className="w-16 h-16 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path>
                        </svg>
                        <p className="text-gray-400">Pie Chart Placeholder</p>
                        <p className="text-gray-500 text-sm mt-2">Event distribution breakdown</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="card">
                  <h3 className="text-xl font-semibold text-white mb-6">Performance Metrics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { label: 'Avg. Response Time', value: '2.4 hours', change: '-15%', positive: true },
                      { label: 'Conversion Rate', value: '68%', change: '+8%', positive: true },
                      { label: 'User Satisfaction', value: '4.8/5', change: '+0.3', positive: true },
                    ].map((metric, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-white mb-2">{metric.value}</div>
                        <div className="text-sm text-gray-400 mb-1">{metric.label}</div>
                        <div className={`text-sm font-medium ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                          {metric.change}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'events' && (
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white">Event Management</h3>
                    <p className="text-gray-400 text-sm">Configure and monitor all events</p>
                  </div>
                  <button className="btn btn-primary">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                    Add Event
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {['Prompting', 'Gaming', 'Robotics', 'Quiz/Puzzle', 'Cad-Design', 'Model & Project presentation', 'Debate', 'Photography', 'IDEA PITCHING'].map((event) => (
                    <div key={event} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-200 group">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-medium text-white group-hover:text-blue-400 transition-colors">{event}</h4>
                        <div className="flex items-center gap-2">
                          <span className="badge badge-success text-xs">Active</span>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <svg className="w-4 h-4 text-gray-400 hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Registrations</span>
                          <span className="text-white font-medium">{eventRegistrationCounts[event] || 0}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Capacity</span>
                          <span className="text-white font-medium">50</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                          <div 
                            className="bg-linear-to-r from-blue-500 to-purple-500 h-2 rounded-full" 
                            style={{ width: `${((eventRegistrationCounts[event] || 0) / 50) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="card">
                  <h3 className="text-xl font-semibold text-white mb-6">System Settings</h3>
                  <div className="space-y-6">
                    {[
                      { label: 'Email Notifications', description: 'Receive email alerts for new registrations', enabled: true },
                      { label: 'Auto-Approval', description: 'Automatically approve qualifying registrations', enabled: false },
                      { label: 'Maintenance Mode', description: 'Temporarily disable registration system', enabled: false },
                      { label: 'Analytics Tracking', description: 'Track user behavior and system performance', enabled: true },
                    ].map((setting, index) => (
                      <div key={index} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                        <div>
                          <h4 className="font-medium text-white">{setting.label}</h4>
                          <p className="text-sm text-gray-400">{setting.description}</p>
                        </div>
                        <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          setting.enabled ? 'bg-blue-600' : 'bg-gray-600'
                        }`}>
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            setting.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Pending Approvals</span>
                  <span className="badge badge-warning">{stats.pending}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Total Events</span>
                  <span className="badge badge-success">9</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Total Registrations</span>
                  <span className="badge badge-success">{stats.total}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Approval Rate</span>
                  <span className="badge badge-info">87%</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-2 h-2 ${activity.color} rounded-full mt-2`}></div>
                    <div className="flex-1">
                      <p className="text-sm text-white font-medium">{activity.message}</p>
                      <p className="text-xs text-gray-400">{activity.detail}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full btn btn-primary text-sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                  Create New Event
                </button>
                <button className="w-full btn btn-secondary text-sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                  </svg>
                  Export Reports
                </button>
                <button className="w-full btn btn-secondary text-sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  System Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Registration Details Modal */}
      {selectedRegistration && (
        <div className="modal-overlay">
          <div className="modal-content max-w-4xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-white">Registration Details</h3>
              <button
                onClick={() => setSelectedRegistration(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <span className="text-sm text-gray-400">Reference ID</span>
                    <p className="font-medium text-white mt-1">{selectedRegistration.id}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <span className="text-sm text-gray-400">Registration Date</span>
                    <p className="font-medium text-white mt-1">{selectedRegistration.registrationDate}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <span className="text-sm text-gray-400">Team Size</span>
                    <p className="font-medium text-white mt-1">{selectedRegistration.teamSize} members</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <span className="text-sm text-gray-400">Status</span>
                    <div className="mt-1">
                      <span className="status-indicator status-pending">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                        {selectedRegistration.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <span className="text-sm text-gray-400">Team Leader Information</span>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Name</span>
                      <span className="text-white font-medium">{selectedRegistration.leaderName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Email</span>
                      <span className="text-white font-medium">{selectedRegistration.email}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Phone</span>
                      <span className="text-white font-medium">{selectedRegistration.phone}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <span className="text-sm text-gray-400">Institution Details</span>
                  <p className="font-medium text-white mt-1">{selectedRegistration.college}</p>
                </div>
                
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <span className="text-sm text-gray-400">Event Category</span>
                  <div className="mt-1">
                    <span className="badge badge-success">{selectedRegistration.eventName}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="card">
                  <h4 className="font-semibold text-white mb-4">Actions</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => handleAccept(selectedRegistration.id)}
                      className="w-full btn btn-success"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Accept Registration
                    </button>
                    <button
                      onClick={() => handleDecline(selectedRegistration.id)}
                      className="w-full btn btn-danger"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                      Decline Registration
                    </button>
                  </div>
                </div>
                
                <div className="card">
                  <h4 className="font-semibold text-white mb-4">Additional Info</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Payment Status</span>
                      <span className="badge badge-warning">Pending</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Document Upload</span>
                      <span className="badge badge-success">Complete</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Verification</span>
                      <span className="badge badge-info">In Progress</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;