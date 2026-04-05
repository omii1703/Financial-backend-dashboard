import axiosInstance from './axios';
import { Record, GetRecordsResponse, CreateRecordRequest, UpdateRecordRequest, RecordsQueryParams } from '@/types';

export const recordsApi = {
  getRecords: async (params?: RecordsQueryParams): Promise<GetRecordsResponse> => {
    const response = await axiosInstance.get('/records', { params });
    return response.data.data;
  },

  getRecordById: async (id: string): Promise<Record> => {
    const response = await axiosInstance.get(`/records/${id}`);
    return response.data.data;
  },

  createRecord: async (data: CreateRecordRequest): Promise<Record> => {
    const response = await axiosInstance.post('/records', data);
    return response.data.data;
  },

  updateRecord: async (id: string, data: UpdateRecordRequest): Promise<Record> => {
    try {
      const response = await axiosInstance.put(`/records/${id}`, data);
      return response.data.data;
    } catch (error: any) {
      console.error(`[recordsApi] Error updating record ${id}:`, error);
      throw error;
    }
  },

  deleteRecord: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/records/${id}`);
  },
};
