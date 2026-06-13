// Simple client-side auth service using localStorage to simulate signup and login
// This allows the UI to be fully interactive immediately, while being easily connected to a real API.

const USERS_KEY = 'flowmatic_users';
const SESSION_KEY = 'flowmatic_session';

const getStoredUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const authService = {
  signup: async (name, email, password, teamName) => {
    // Simulate API network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const users = getStoredUsers();
    
    // Validate uniqueness
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      name,
      email: email.toLowerCase(),
      password, // Simple mock storage
      team: {
        id: 'team_' + Math.random().toString(36).substr(2, 9),
        name: teamName
      },
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Log the user in
    const session = {
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        team: newUser.team
      },
      token: 'mock_jwt_token_' + Math.random().toString(36).substr(2, 12),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    };
    
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  login: async (email, password) => {
    // Simulate API network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const users = getStoredUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user || user.password !== password) {
      throw new Error('Invalid email or password.');
    }

    const session = {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        team: user.team
      },
      token: 'mock_jwt_token_' + Math.random().toString(36).substr(2, 12),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser: () => {
    const sessionStr = localStorage.getItem(SESSION_KEY);
    if (!sessionStr) return null;
    
    try {
      const session = JSON.parse(sessionStr);
      // Check expiry
      if (new Date(session.expiresAt) < new Date()) {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      return session.user;
    } catch (e) {
      return null;
    }
  },

  isAuthenticated: () => {
    return authService.getCurrentUser() !== null;
  }
};
