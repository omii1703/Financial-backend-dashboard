import axiosInstance from './axios';
import { SummaryData, TrendData, CategoryBreakdown } from '@/types';

export const dashboardApi = {
  getSummary: async (): Promise<SummaryData> => {
    const response = await axiosInstance.get('/dashboard/summary');
    return response.data.data;
  },

  getTrends: async (months: number = 6): Promise<TrendData[]> => {
    const response = await axiosInstance.get('/dashboard/trends', { params: { months } });
    return response.data.data;
  },

  getCategoryBreakdown: async (): Promise<CategoryBreakdown[]> => {
    const response = await axiosInstance.get('/dashboard/category-breakdown');
    return response.data.data;
  },
};
