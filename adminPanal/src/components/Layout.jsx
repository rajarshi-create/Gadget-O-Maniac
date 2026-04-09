import React from 'react';
import HeaderControls from './HeaderControls';

const Layout = ({ children, searchQuery, setSearchQuery, eventFilter, setEventFilter }) => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-dark flex flex-col">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-lg border-b border-white/10 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 w-full">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-button rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Gadget-O-Maniacs 2K26 Admin Portal</h1>
                <p className="text-gray-400 text-sm">Event Registration Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">Admin User</p>
                <p className="text-gray-400 text-xs">admin@techfest.com</p>
              </div>
              <div className="w-8 h-8 bg-linear-to-r from-green-500 to-blue-500 rounded-full"></div>
            </div>
          </div>
          
          {/* Search and Filter Controls */}
          <HeaderControls
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            eventFilter={eventFilter}
            setEventFilter={setEventFilter}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-lg border-t border-white/10 mt-auto w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 TechFest Admin Portal. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Documentation</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Support</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">API</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
