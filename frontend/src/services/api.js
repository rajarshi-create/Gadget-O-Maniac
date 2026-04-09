const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  // Events API
  static async getEvents() {
    try {
      const response = await fetch(`${API_BASE_URL}/events`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  }

  static async getEvent(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/events/${id}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching event:', error);
      throw error;
    }
  }

  // Registrations API
  static async submitRegistration(registrationData) {
    try {
      const response = await fetch(`${API_BASE_URL}/registrations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      return data;
    } catch (error) {
      console.error('Error submitting registration:', error);
      throw error;
    }
  }

  static async getRegistrationByCode(code) {
    try {
      const response = await fetch(`${API_BASE_URL}/registrations/${code}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching registration:', error);
      throw error;
    }
  }

  static async updateRegistrationStatus(code, status) {
    try {
      const response = await fetch(`${API_BASE_URL}/registrations/${code}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Status update failed');
      }

      return data;
    } catch (error) {
      console.error('Error updating registration status:', error);
      throw error;
    }
  }
}

export default ApiService;
