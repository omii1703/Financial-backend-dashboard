import prisma from '../utils/prisma';
import { AppError } from '../utils/errors';

export class RecordService {
  async createRecord(userId: string, data: any) {
    return prisma.record.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  async getRecords(userId: string, role: string, filters: any) {
    const pageNum = parseInt(filters.page as string) || 1;
    const limitNum = parseInt(filters.limit as string) || 10;
    const { type, categoryId, startDate, endDate, search } = filters;
    const skip = (pageNum - 1) * limitNum;

    const where: any = {
      deletedAt: null, // Exclude soft-deleted records
    };

    // If not admin/analyst, filter by userId
    if (role !== 'ADMIN' && role !== 'ANALYST') {
      where.userId = userId;
    }

    if (type) where.type = type;
    if (categoryId) where.categoryId = categoryId;
    
    if (search) {
      where.OR = [
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    const [records, total] = await Promise.all([
      prisma.record.findMany({
        where,
        skip,
        take: limitNum,
        include: { category: true },
        orderBy: { date: 'desc' },
      }),
      prisma.record.count({ where }),
    ]);

    return {
      records,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    };
  }

  async getRecordById(recordId: string, userId: string, role: string) {
    const where: any = { id: recordId, deletedAt: null };
    
    if (role !== 'ADMIN' && role !== 'ANALYST') {
      where.userId = userId;
    }

    const record = await prisma.record.findFirst({
      where,
      include: { category: true },
    });

    if (!record) {
      throw new AppError(404, 'Record not found', 'RECORD_NOT_FOUND');
    }

    return record;
  }

  async updateRecord(recordId: string, userId: string, role: string, data: any) {
    const record = await this.getRecordById(recordId, userId, role);

    // Filter data to only include allowed fields for Prisma update
    // This prevents passing nested objects like 'category' which would cause an error
    const updateData = { ...data };
    delete updateData.id;
    delete updateData.userId;
    delete updateData.user;
    delete updateData.category;
    delete updateData.createdAt;
    delete updateData.updatedAt;

    console.log(`[DEBUG] Final Prisma Update Data:`, JSON.stringify(updateData, null, 2));

    return prisma.record.update({
      where: { id: recordId },
      data: updateData,
      include: { category: true },
    });
  }

  async deleteRecord(recordId: string, userId: string, role: string) {
    const record = await this.getRecordById(recordId, userId, role);

    // Soft delete
    return prisma.record.update({
      where: { id: recordId },
      data: { deletedAt: new Date() },
    });
  }
}

export const recordService = new RecordService();
