import { create } from 'zustand';
import { User, Role } from '@/types';

interface AuthStore {
  token: string | null;
  user: User | null;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  hasRole: (role: Role) => boolean;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('authToken') : null,
  user: null,

  setToken: (token) => {
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
    set({ token });
  },

  setUser: (user) => set({ user }),

  login: (token, user) => {
    localStorage.setItem('authToken', token);
    set({ token, user });
  },

  logout: () => {
    localStorage.removeItem('authToken');
    set({ token: null, user: null });
  },

  isAuthenticated: () => {
    const { token } = get();
    return !!token;
  },

  hasRole: (role) => {
    const { user } = get();
    return user?.role === role;
  },
}));
