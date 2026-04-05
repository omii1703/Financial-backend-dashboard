import axiosInstance from './axios';
import { LoginResponse, RegisterResponse, User } from '@/types';

export const authApi = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await axiosInstance.post('/auth/login', { email, password });
    return response.data.data;
  },

  register: async (email: string, name: string, password: string): Promise<RegisterResponse> => {
    const response = await axiosInstance.post('/auth/register', { email, name, password });
    return response.data.data;
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await axiosInstance.get('/auth/me');
    return response.data.data;
  },
};
