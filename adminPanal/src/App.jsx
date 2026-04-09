import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [eventFilter, setEventFilter] = useState('All');

  return (
    <Layout
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      eventFilter={eventFilter}
      setEventFilter={setEventFilter}
    >
      <Dashboard searchQuery={searchQuery} eventFilter={eventFilter} />
    </Layout>
  );
}

export default App;