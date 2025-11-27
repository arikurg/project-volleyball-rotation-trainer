const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Helper function to get auth token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// Auth API
export const authAPI = {
  register: async (username, email, password) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, email, password })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Registration failed');
    }
    
    return response.json();
  },

  login: async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Login failed');
    }
    
    return response.json();
  },

  getMe: async () => {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to get user info');
    }
    
    return response.json();
  }
};

// Sessions API
export const sessionsAPI = {
  save: async (sessionData) => {
    const response = await fetch(`${API_URL}/sessions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(sessionData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to save session');
    }
    
    return response.json();
  },

  getHistory: async (rotationType = null, limit = 50) => {
    const params = new URLSearchParams();
    if (rotationType) params.append('rotationType', rotationType);
    params.append('limit', limit);
    
    const response = await fetch(`${API_URL}/sessions/history?${params}`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to get history');
    }
    
    return response.json();
  },

  getStats: async () => {
    const response = await fetch(`${API_URL}/sessions/stats`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to get stats');
    }
    
    return response.json();
  },

  getLeaderboard: async (rotationType = null, limit = 10) => {
    const params = new URLSearchParams();
    if (rotationType) params.append('rotationType', rotationType);
    params.append('limit', limit);
    
    const response = await fetch(`${API_URL}/sessions/leaderboard?${params}`);
    
    if (!response.ok) {
      throw new Error('Failed to get leaderboard');
    }
    
    return response.json();
  }
};

