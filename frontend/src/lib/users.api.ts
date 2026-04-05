import axiosInstance from './axios';
import { GetUsersResponse, User, UpdateUserRoleRequest } from '@/types';

export const usersApi = {
  getUsers: async (): Promise<GetUsersResponse> => {
    const response = await axiosInstance.get('/users');
    return response.data.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data.data;
  },

  updateUserRole: async (id: string, data: UpdateUserRoleRequest): Promise<User> => {
    const response = await axiosInstance.patch(`/users/${id}`, data);
    return response.data.data;
  },

  toggleUserStatus: async (id: string): Promise<User> => {
    const response = await axiosInstance.patch(`/users/${id}/toggle-status`);
    return response.data.data;
  },
};
