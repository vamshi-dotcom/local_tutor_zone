import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI, setAuthToken } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (!storedToken) {
        setLoading(false);
        return;
      }

      setAuthToken(storedToken);

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

      try {
        const response = await authAPI.getCurrentUser();
        const currentUser = response?.data?.user || null;
        setUser(currentUser);
        localStorage.setItem('user', JSON.stringify(currentUser));
      } catch (error) {
        setAuthToken('');
        setUser(null);
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    const response = await authAPI.login(email, password);
    const loggedInUser = response?.data?.user || null;
    const token = response?.token || '';

    setAuthToken(token);
    setUser(loggedInUser);
    localStorage.setItem('user', JSON.stringify(loggedInUser));

    return loggedInUser;
  };

  const register = async (userData) => {
    const response = await authAPI.register(userData);
    const newUser = response?.data?.user || null;
    const token = response?.token || '';

    setAuthToken(token);
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));

    return newUser;
  };

  const updateProfile = async (profileData) => {
    const response = await authAPI.updateProfile(profileData);
    const updatedUser = response?.data?.user || null;

    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));

    return updatedUser;
  };

  const logout = () => {
    setUser(null);
    setAuthToken('');
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    register,
    updateProfile,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
