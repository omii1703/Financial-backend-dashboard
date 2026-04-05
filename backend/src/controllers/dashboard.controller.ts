/// <reference path="../types/express.d.ts" />
import { Request, Response } from 'express';
import { analyticsService } from '../services/analytics.service';
import { successResponse, errorResponse } from '../utils/response';

export const getSummary = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;
    const role = req.user?.role as string;

    const summary = await analyticsService.getDashboardSummary(userId, role);

    return successResponse(res, 200, 'Dashboard summary retrieved', summary);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const getTrends = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;
    const role = req.user?.role as string;
    const months = req.query.months as string;

    const trends = await analyticsService.getTrends(
      userId,
      role,
      months ? parseInt(months) : 6
    );

    return successResponse(res, 200, 'Trends retrieved successfully', trends);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const getCategoryBreakdown = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;
    const role = req.user?.role as string;

    const breakdown = await analyticsService.getCategoryBreakdown(userId, role);

    return successResponse(
      res,
      200,
      'Category breakdown retrieved',
      breakdown
    );
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};
