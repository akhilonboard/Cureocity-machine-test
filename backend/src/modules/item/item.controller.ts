import { Request, Response } from 'express';
import statusCodes from 'http-status';

import { getLogger } from '@/app/config/logger.config';
import { sendResponse } from '@/util/helpers/sendResponse.helper';

import { ItemService } from './item.service';

const logger = getLogger('auth controller');

export class ItemController {
  static async createItem(req: Request, res: Response): Promise<void> {
    try {
      const result = await ItemService.create(req.body);
      if (result.success) {
        sendResponse(res, statusCodes.CREATED, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.BAD_REQUEST, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Create item controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }

  async getAllItems(req: Request, res: Response): Promise<void> {
    try {
      const result = await new ItemService().getAll();
      if (result.success) {
        sendResponse(res, statusCodes.OK, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.NOT_FOUND, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Get all items controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }

  async updateItem(req: Request, res: Response): Promise<void> {
    try {
      const itemId = req.params.id;
      const updateData = req.body;
      const result = await new ItemService().update(itemId, updateData);
      if (result.success) {
        sendResponse(res, statusCodes.OK, result.success, result.message, result.data);
      } else {
        sendResponse(res, statusCodes.NOT_FOUND, result.success, result.message, result.data);
      }
    } catch (error) {
      logger.error('Update item controller error:', error);
      sendResponse(res, statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal server error');
    }
  }
}
