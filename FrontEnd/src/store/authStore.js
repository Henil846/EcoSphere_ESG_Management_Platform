import { create } from 'zustand';
import api from '../services/api';

const useAuthStore = create((set) => ({
  user: null,
  isLoading: false,
  error: null,

  register: async ({ name, email, password }) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post('/auth/register', {
        name,
        email,
        password,
        role: 'Client',
        location: 'Default',
      });
      set({ user: { ...res.data.user, name }, isLoading: false });
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      set({ error: message, isLoading: false });
      return { success: false, message };
    }
  },

  login: async ({ email, password }) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post('/auth/login', { email, password });
      set({ user: res.data.user, isLoading: false });
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      set({ error: message, isLoading: false });
      return { success: false, message };
    }
  },

  fetchProfile: async () => {
    try {
      const res = await api.get('/user/profile');
      set({ user: res.data.user });
      return { success: true };
    } catch (err) {
      return { success: false };
    }
  },

  updateProfile: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.put('/user/profile', data);
      set({ user: res.data.user, isLoading: false });
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Update failed';
      set({ error: message, isLoading: false });
      return { success: false, message };
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      // Ignore logout errors
    }
    set({ user: null, error: null });
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
