/// <reference path="../types/express.d.ts" />
import { Request, Response } from 'express';
import { userService } from '../services/user.service';
import { successResponse, errorResponse } from '../utils/response';

export const getUsers = async (req: Request, res: Response) => {
  try {
    const page = req.query.page as string;
    const limit = req.query.limit as string;
    const search = req.query.search as string;

    const result = await userService.getUsers(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 10,
      search
    );

    return successResponse(res, 200, 'Users retrieved successfully', result);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserById(req.params.id);

    return successResponse(res, 200, 'User retrieved successfully', user);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);

    return successResponse(res, 200, 'User updated successfully', user);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};

export const toggleStatus = async (req: Request, res: Response) => {
  try {
    const user = await userService.toggleUserStatus(req.params.id);

    return successResponse(res, 200, 'User status toggled successfully', user);
  } catch (err: any) {
    return errorResponse(res, err.statusCode || 500, err.message);
  }
};
