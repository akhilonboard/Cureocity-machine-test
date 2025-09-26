import { Request, Response } from 'express';
import statusCodes from 'http-status';

import { getLogger } from '@/app/config/logger.config';
import { sendResponse } from '@/util/helpers/sendResponse.helper';

import { AuthService } from './auth.service';

const logger = getLogger('auth controller');

interface ExtendedRequest extends Request {
  user?: { _id: string };
}
export class AuthController {
  static async login(req: Request, res: Response): Promise<void> {
    try {
      const result = await AuthService.login(req.body);

      if (result.success) {
        if (process.env.NODE_ENV !== 'development') delete result?.data?.token;
        sendResponse(res, statusCodes.OK, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.UNAUTHORIZED, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Login controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }

  static async register(req: Request, res: Response): Promise<void> {
    try {
      const result = await AuthService.register(req.body);
      if (result.success) {
        sendResponse(res, statusCodes.CREATED, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.BAD_REQUEST, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Register controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }

  static async registerMember(req: ExtendedRequest, res: Response): Promise<void> {
    try {
      const userId = req.user?._id || '';
      const result = await AuthService.registerMember(req.body, userId);
      if (result.success) {
        sendResponse(res, statusCodes.CREATED, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.BAD_REQUEST, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Register member controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }
  static async listMembers(req: ExtendedRequest, res: Response): Promise<void> {
    try {
      const userId = req.user?._id || '';
      const result = await AuthService.listMembers(userId);
      if (result.success) {
        sendResponse(res, statusCodes.OK, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.UNAUTHORIZED, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('List members controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }

  static async updateMember(req: ExtendedRequest, res: Response): Promise<void> {
    try {
      const memberId = req.params.id;

      const result = await AuthService.updateMember(memberId, req.body);
      if (result.success) {
        sendResponse(res, statusCodes.OK, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.UNAUTHORIZED, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Update member controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }
}
