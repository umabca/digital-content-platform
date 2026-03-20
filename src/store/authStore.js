import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  
  // Simulate Login
  login: (userData) => set({ user: userData, isAuthenticated: true }),
  
  // Logout & Clear Session (PRS Requirement 3)
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, isAuthenticated: false });
  },
}));