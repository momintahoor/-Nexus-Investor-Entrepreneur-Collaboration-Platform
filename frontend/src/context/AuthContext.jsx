import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/client';
import { createDemoSession, getDemoUserFromStorage, isDemoCredentials, isDemoMode } from '../utils/demoAuth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);

  const persistSession = (data) => {
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    if (data.demoMode) {
      localStorage.setItem('demoMode', 'true');
      setDemoMode(true);
    } else {
      localStorage.removeItem('demoMode');
      setDemoMode(false);
    }
    setUser(data.user);
  };

  const login = async (credentials) => {
    try {
      const { data } = await api.post('/auth/login', credentials);
      if (data.requiresOtp) return data;
      persistSession(data);
      return data;
    } catch (err) {
      const isNetworkError = !err.response;
      if (isNetworkError && isDemoCredentials(credentials.email, credentials.password)) {
        const session = createDemoSession(credentials.email);
        persistSession(session);
        return session;
      }
      throw err;
    }
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    persistSession(data);
    return data;
  };

  const logout = async () => {
    try {
      if (!isDemoMode()) await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('demoEmail');
      localStorage.clear();
      setUser(null);
      setDemoMode(false);
    }
  };

  const refreshProfile = async () => {
    const { data } = await api.get('/users/profile');
    setUser(data.user);
    return data.user;
  };

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      setLoading(false);
      return;
    }
    if (isDemoMode()) {
      const demoUser = getDemoUserFromStorage();
      if (demoUser) {
        setUser(demoUser);
        setDemoMode(true);
      }
      setLoading(false);
      return;
    }
    api.get('/users/profile')
      .then(({ data }) => setUser(data.user))
      .catch(() => localStorage.clear())
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, demoMode, login, register, logout, refreshProfile, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
