// src/context/AuthContext.js
import { createContext, useContext, useEffect, useState } from 'react';
import { getToken } from '../utils/token';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getToken());

  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    setToken(null);
  };

  useEffect(() => {
    const storedToken = getToken();
    if (storedToken !== token) {
      setToken(storedToken);
    }
  }, [token]); // <-- ✅ added dependency

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

