import { RecordType } from './auth.types';

export interface Record {
  id: string;
  userId: string;
  amount: number;
  type: RecordType;
  categoryId: string;
  category?: { id: string; name: string };
  description: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRecordRequest {
  amount: number;
  type: RecordType;
  categoryId: string;
  description: string;
  date: string;
}

export interface UpdateRecordRequest {
  amount?: number;
  type?: RecordType;
  categoryId?: string;
  description?: string;
  date?: string;
}

export interface GetRecordsResponse {
  records: Record[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface RecordsQueryParams {
  page?: number;
  limit?: number;
  type?: RecordType;
  categoryId?: string;
  startDate?: string;
  endDate?: string;
  sortBy?: 'date' | 'amount';
  sortOrder?: 'asc' | 'desc';
}
