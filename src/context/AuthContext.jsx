import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const ROLES = {
  ADMIN: 'ADMIN',
  OFFICER: 'OFFICER',
  FIELD_STAFF: 'FIELD_STAFF'
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [user, setUser] = useState({
    name: 'Ahmed Hassan',
    role: ROLES.ADMIN, // Default to ADMIN for demo versatility
    division: 'Northern Range Division',
    avatar: 'https://i.pravatar.cc/150?u=ahmed'
  });

  const login = (role = ROLES.OFFICER) => {
    setIsLoggedIn(true);
    setUser(prev => ({ ...prev, role }));
  };
  
  const logout = () => setIsLoggedIn(false);

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout, ROLES }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
