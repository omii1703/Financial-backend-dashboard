'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { recordsApi } from '@/lib/records.api';
import { RecordsQueryParams, UpdateRecordRequest } from '@/types';

export const useRecords = (params?: RecordsQueryParams) => {
  return useQuery({
    queryKey: ['records', params],
    queryFn: () => recordsApi.getRecords(params),
  });
};

export const useRecord = (id: string) => {
  return useQuery({
    queryKey: ['record', id],
    queryFn: () => recordsApi.getRecordById(id),
    enabled: !!id,
  });
};

export const useCreateRecord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: recordsApi.createRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
    },
  });
};

export const useUpdateRecord = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateRecordRequest) => recordsApi.updateRecord(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
      queryClient.invalidateQueries({ queryKey: ['record', id] });
    },
  });
};

export const useDeleteRecord = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => recordsApi.deleteRecord(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
    },
  });
};
