import React, { createContext, useEffect, useState } from 'react';
import apiClient from '../lib/apiClient.js';
import { ENDPOINTS } from '../lib/endpoints.js';
import { getJson, removeKey, setJson } from '../lib/storage.js';
import useNotification from '../hooks/useNotification.js';

const STORAGE_KEY = 'mtro_auth';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const { notify } = useNotification();

  useEffect(() => {
    const saved = getJson(STORAGE_KEY);
    if (saved && saved.token && saved.user) {
      setUser(saved.user);
      setToken(saved.token);
      apiClient.defaults.headers.common.Authorization = `Bearer ${saved.token}`;
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (token) {
      apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete apiClient.defaults.headers.common.Authorization;
    }
  }, [token]);

  const handleAuthResponse = (payload) => {
    const next = { user: payload.user, token: payload.token };
    setUser(next.user);
    setToken(next.token);
    setJson(STORAGE_KEY, next);
  };

  const login = async (email, password) => {
    const res = await apiClient.post(ENDPOINTS.auth.login, { email, password });
    handleAuthResponse(res.data.data);
    notify('Logged in successfully.', 'success');
    return res.data.data.user;
  };

  const register = async (values) => {
    const res = await apiClient.post(ENDPOINTS.auth.register, values);
    handleAuthResponse(res.data.data);
    notify('Account created. Welcome to MTR-O SHOP.', 'success');
  };

  const refreshMe = async () => {
    const res = await apiClient.get(ENDPOINTS.auth.me);
    setUser(res.data.data);
  };

  const logout = () => {
    notify('You have been logged out.', 'info');
    setUser(null);
    setToken(null);
    removeKey(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout, refreshMe }}
    >
      {children}
    </AuthContext.Provider>
  );
}
