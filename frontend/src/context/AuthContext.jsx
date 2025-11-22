import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const savedUser = localStorage.getItem('user');
    
    if (savedUser && savedUser !== 'undefined') {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.warn('Failed to parse user from localStorage:', e);
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  };

  const login = (email, password) => {
    if (email === 'kindoung7@gmail.com' && password === 'kin123') {
      const adminUser = { id: 1, name: 'Admin User', email: 'kindoung7@gmail.com', role: 'admin' };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return { success: true, user: adminUser };
    } else if (email === 'user@example.com' && password === 'user123') {
      const regularUser = { id: 2, name: 'Regular User', email: 'user@example.com', role: 'user' };
      setUser(regularUser);
      localStorage.setItem('user', JSON.stringify(regularUser));
      return { success: true, user: regularUser };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    logout,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};