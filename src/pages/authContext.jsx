import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create the Context
const AuthContext = createContext(null);

// 2. Create the Provider Component
export const AuthProvider = ({ children }) => {
  // Load user and token from localStorage if available
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);

  // Persist user and token in localStorage whenever they change
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }

    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [token, user]);

  // Login function
  const login = async (username, password) => {
    try {
      const response = await fetch('https://malnadpgbackend.onrender.com/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Login failed');
      }

      const data = await response.json();

      // Set user and token
      setUser(data.user);
      setToken(data.token);

      return data; // Return data so page can navigate
    } catch (error) {
      console.error('Login Error:', error);
      throw error; // Let the component handle the alert
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
  };

  // Optional: Role-based flags
  const isAdmin = user?.role === 'admin';
  const isuser = user?.role === 'user';

  // Value provided to context consumers
  const value = {
    user,
    token,
    login,
    logout,
    isLoggedIn: !!user && !!token,
    isAdmin,
    isuser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 3. Custom hook for easier usage
export const useAuth = () => {
  return useContext(AuthContext);
};
