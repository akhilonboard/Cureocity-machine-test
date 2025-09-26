import { Request, Response } from 'express';
import statusCodes from 'http-status';

import { getLogger } from '@/app/config/logger.config';
import { sendResponse } from '@/util/helpers/sendResponse.helper';

import { ShoppingListService } from './shoping-list.service';

const logger = getLogger('auth controller');

export class ShoppingController {
  static async createItem(req: Request, res: Response): Promise<void> {
    try {
      const result = await ShoppingListService.create(req.body);

      if (result.success) {
        sendResponse(res, statusCodes.CREATED, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.BAD_REQUEST, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Create shopping list controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }

  async getAllItems(req: Request, res: Response): Promise<void> {
    try {
      const result = await ShoppingListService.getAll();
      if (result.success) {
        sendResponse(res, statusCodes.OK, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.BAD_REQUEST, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Get all shopping lists controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }

  async updateItem(req: Request, res: Response): Promise<void> {
    try {
      const result = await ShoppingListService.update(req.params.id, req.body);
      if (result.success) {
        sendResponse(res, statusCodes.OK, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.BAD_REQUEST, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Update shopping list controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }

  async deleteItem(req: Request, res: Response): Promise<void> {
    try {
      const result = await ShoppingListService.delete(req.params.id);
      if (result.success) {
        sendResponse(res, statusCodes.OK, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.BAD_REQUEST, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Delete shopping list controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }
}
