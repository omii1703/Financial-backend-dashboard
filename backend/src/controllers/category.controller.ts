/// <reference path="../types/express.d.ts" />
import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { successResponse, errorResponse } from '../utils/response';

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' },
    });

    return successResponse(res, 200, 'Categories retrieved successfully', categories);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return errorResponse(res, 400, 'Category name is required');
    }

    const category = await prisma.category.create({
      data: { name },
    });

    return successResponse(res, 201, 'Category created successfully', category);
  } catch (err: any) {
    if (err.code === 'P2002') {
      return errorResponse(res, 409, 'Category already exists');
    }
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};
