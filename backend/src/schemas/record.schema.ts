import { z } from 'zod';

export const createRecordSchema = z.object({
  categoryId: z.string().min(1, 'Category is required'),
  type: z.enum(['INCOME', 'EXPENSE', 'TRANSFER']),
  amount: z.number().positive('Amount must be positive'),
  description: z.string().optional(),
  date: z.preprocess((arg) => (typeof arg === 'string' ? new Date(arg) : arg), z.date()),
});

export const updateRecordSchema = createRecordSchema.partial();

export const recordFilterSchema = z.object({
  type: z.enum(['INCOME', 'EXPENSE', 'TRANSFER']).optional(),
  categoryId: z.string().optional(),
  startDate: z.preprocess((arg) => (typeof arg === 'string' ? new Date(arg) : arg), z.date()).optional(),
  endDate: z.preprocess((arg) => (typeof arg === 'string' ? new Date(arg) : arg), z.date()).optional(),
  page: z.coerce.number().int().default(1),
  limit: z.coerce.number().int().default(10),
});

export type CreateRecordInput = z.infer<typeof createRecordSchema>;
export type UpdateRecordInput = z.infer<typeof updateRecordSchema>;
export type RecordFilterInput = z.infer<typeof recordFilterSchema>;
