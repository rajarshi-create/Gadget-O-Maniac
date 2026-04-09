import { useState, useEffect } from 'react';

export const useRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('http://localhost:5000/api/registrations');
        const json = await response.json();
        
        if (json.success) {
          const mappedData = json.data.map(reg => ({
            id: reg.registrationCode,
            leaderName: reg.teamLeader?.name || 'N/A',
            email: reg.teamLeader?.email || 'N/A',
            college: reg.teamLeader?.college || 'N/A',
            eventName: reg.eventTitle || 'Unknown Event',
            teamSize: (reg.teamMembers?.length || 0) + 1,
            status: reg.status === 'registered' ? 'Pending' : (reg.status === 'confirmed' ? 'Approved' : 'Rejected')
          }));
          setRegistrations(mappedData);
        } else {
          throw new Error(json.message || 'Error fetching');
        }
      } catch (err) {
        setError('Failed to fetch registrations');
        console.error('Error fetching registrations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, []);

  const updateRegistrationStatus = async (id, newStatus) => {
    try {
      // Map UI status back to DB status
      let dbStatus = 'registered';
      if (newStatus === 'Approved') dbStatus = 'confirmed';
      if (newStatus === 'Rejected') dbStatus = 'cancelled';

      const response = await fetch(`http://localhost:5000/api/registrations/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: dbStatus })
      });
      const data = await response.json();
      
      if (data.success) {
        setRegistrations(prev => 
          prev.map(reg => 
            reg.id === id ? { ...reg, status: newStatus } : reg
          )
        );
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error updating registration:', err);
      return false;
    }
  };

  const deleteRegistration = async (id) => {
    try {
      // There's no delete API yet, so we emulate deletion or just fail gracefully
      console.warn('Delete endpoint not implemented on backend yet.');
      // Keep optimistic delete for UI sake
      setRegistrations(prev => prev.filter(reg => reg.id !== id));
      return true;
    } catch (err) {
      console.error('Error deleting registration:', err);
      return false;
    }
  };

  return {
    registrations,
    loading,
    error,
    updateRegistrationStatus,
    deleteRegistration
  };
};
