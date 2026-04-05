/// <reference path="../types/express.d.ts" />
import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { successResponse, errorResponse } from '../utils/response';
import prisma from '../utils/prisma';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, name, password } = req.body;

    const token = await authService.register(email, name, password);

    return successResponse(res, 201, 'User registered successfully', { token });
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const token = await authService.login(email, password);

    return successResponse(res, 200, 'Login successful', { token });
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const getCurrentUser = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    return successResponse(res, 200, 'User retrieved successfully', user);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};
