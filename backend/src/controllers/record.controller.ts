/// <reference path="../types/express.d.ts" />
import { Request, Response } from 'express';
import { recordService } from '../services/record.service';
import { successResponse, errorResponse } from '../utils/response';

export const createRecord = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;

    const record = await recordService.createRecord(userId, req.body);

    return successResponse(res, 201, 'Record created successfully', record);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const getRecords = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;
    const role = req.user?.role as string;

    const result = await recordService.getRecords(userId, role, req.query);

    return successResponse(res, 200, 'Records retrieved successfully', result);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const getRecord = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;
    const role = req.user?.role as string;

    const record = await recordService.getRecordById(req.params.id, userId, role);

    return successResponse(res, 200, 'Record retrieved successfully', record);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const updateRecord = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;
    const role = req.user?.role as string;
    
    console.log(`[DEBUG] Updating record ${req.params.id} for user ${userId} (${role})`);
    console.log('[DEBUG] Record Body:', JSON.stringify(req.body, null, 2));

    const record = await recordService.updateRecord(req.params.id, userId, role, req.body);

    return successResponse(res, 200, 'Record updated successfully', record);
  } catch (err: any) {
    console.error('[ERROR] Update Record Failed:', err);
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const deleteRecord = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId as string;
    const role = req.user?.role as string;

    await recordService.deleteRecord(req.params.id, userId, role);

    return successResponse(res, 200, 'Record deleted successfully');
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};
