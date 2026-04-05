import axiosInstance from './axios';

export interface Category {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export const categoriesApi = {
  getCategories: async (): Promise<Category[]> => {
    const response = await axiosInstance.get('/categories');
    return response.data.data;
  },

  createCategory: async (name: string): Promise<Category> => {
    const response = await axiosInstance.post('/categories', { name });
    return response.data.data;
  },
};
