import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storage';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user on mount
  useEffect(() => {
    const initializeAuth = () => {
      const storedUser = storageService.getCurrentUser();
      setUser(storedUser);
      setLoading(false);
    };
    initializeAuth();
  }, []);

  const register = async (name, email, password, role = 'user') => {
    setLoading(true);
    try {
      const users = await storageService.getUsers();
      if (users.find(u => u.email === email)) {
        throw new Error('Email already registered');
      }

      const newUser = { id: Date.now().toString(), name, email, password, role };
      await storageService.saveUsers([...users, newUser]);
      
      const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
      await storageService.setCurrentUser(sessionUser);
      setUser(sessionUser);
      return sessionUser;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const users = await storageService.getUsers();
      const existingUser = users.find(u => u.email === email && u.password === password);
      
      if (!existingUser) {
        throw new Error('Invalid email or password');
      }

      const sessionUser = { 
        id: existingUser.id, 
        name: existingUser.name, 
        email: existingUser.email, 
        role: existingUser.role 
      };
      await storageService.setCurrentUser(sessionUser);
      setUser(sessionUser);
      return sessionUser;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    await storageService.logout();
    setUser(null);
    setLoading(false);
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
