import { describe, it, expect, jest, afterEach } from '@jest/globals';
import { recordService } from '../services/record.service';
import prisma from '../utils/prisma';

jest.mock('../utils/prisma', () => ({
  __esModule: true,
  default: {
    record: {
      findMany: jest.fn(),
      count: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
    },
  },
}));

describe('Record Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getRecords', () => {
    it('should retrieve records with pagination and filters', async () => {
      const mockRecords = [{ id: '1', amount: 100 }];
      const mockCount = 1;
      
      (prisma.record.findMany as jest.Mock).mockResolvedValue(mockRecords);
      (prisma.record.count as jest.Mock).mockResolvedValue(mockCount);

      const result = await recordService.getRecords('user1', 'VIEWER', { page: '1', limit: '10' });

      expect(prisma.record.findMany).toHaveBeenCalledWith(expect.objectContaining({
        skip: 0,
        take: 10,
        where: expect.objectContaining({ userId: 'user1', deletedAt: null })
      }));
      expect(result.records).toEqual(mockRecords);
      expect(result.pagination.total).toBe(mockCount);
    });

    it('should include all records for ADMIN role', async () => {
      await recordService.getRecords('user1', 'ADMIN', {});
      
      const findManyCall = (prisma.record.findMany as jest.Mock).mock.calls[0][0];
      expect(findManyCall.where.userId).toBeUndefined();
    });
  });

  describe('deleteRecord', () => {
    it('should soft delete a record', async () => {
      const mockRecord = { id: '1', userId: 'user1' };
      (prisma.record.findFirst as jest.Mock).mockResolvedValue(mockRecord);
      (prisma.record.update as jest.Mock).mockResolvedValue({ ...mockRecord, deletedAt: new Date() });

      await recordService.deleteRecord('1', 'user1', 'VIEWER');

      expect(prisma.record.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: expect.objectContaining({ deletedAt: expect.any(Date) })
      });
    });
  });
});
