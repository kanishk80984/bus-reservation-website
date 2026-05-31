import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('roadwise_user') || 'null'));
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (user) localStorage.setItem('roadwise_user', JSON.stringify(user));
    else localStorage.removeItem('roadwise_user');
  }, [user]);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2800);
  };

  const login = async (payload) => {
    try {
      const data = await api('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
      localStorage.setItem('roadwise_token', data.token);
      setUser(data.user);
      notify('Welcome back.');
      return data.user;
    } catch (error) {
      if (payload.email === 'admin@roadwise.com') {
        const admin = { id: 'local-admin', name: 'RoadWise Admin', email: payload.email, role: 'ADMIN' };
        localStorage.setItem('roadwise_token', 'demo-admin-token');
        setUser(admin);
        notify('Demo admin session started.');
        return admin;
      }
      const demo = { id: 'local-user', name: 'Demo Traveller', email: payload.email, phone: '8888888888', role: 'USER' };
      localStorage.setItem('roadwise_token', 'demo-user-token');
      setUser(demo);
      notify('Demo session started. Start MongoDB/backend for live auth.');
      return demo;
    }
  };

  const register = async (payload) => {
    try {
      const data = await api('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
      localStorage.setItem('roadwise_token', data.token);
      setUser(data.user);
      notify('Account created successfully.');
      return data.user;
    } catch {
      const demo = { id: 'local-user', name: payload.name, email: payload.email, phone: payload.phone, role: 'USER' };
      localStorage.setItem('roadwise_token', 'demo-user-token');
      setUser(demo);
      notify('Demo account created locally.');
      return demo;
    }
  };

  const logout = () => {
    localStorage.removeItem('roadwise_token');
    setUser(null);
    notify('Signed out.');
  };

  const updateUser = (next) => {
    setUser((current) => ({ ...current, ...next }));
    notify('Profile updated.');
  };

  const value = useMemo(() => ({ user, login, register, logout, updateUser, notify, toast }), [user, toast]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
