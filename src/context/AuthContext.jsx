// src/context/AuthContext.jsx
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null یعنی کاربر مهمان است
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [redirectPath, setRedirectPath] = useState(null);

  // متد اجرای Login Wall
  const requireAuth = (targetPath, actionCallback) => {
    if (user) {
      if (actionCallback) actionCallback();
      return true;
    } else {
      setRedirectPath(targetPath);
      setIsAuthModalOpen(true);
      return false;
    }
  };

  const login = (userData) => {
    setUser(userData);
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, requireAuth, isAuthModalOpen, setIsAuthModalOpen, redirectPath }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);