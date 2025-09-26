import { getLogger } from '@/app/config/logger.config';
import { Item } from '@/db/models/Item';
import { ApiResponse, IItem } from '@/types';

const logger = getLogger('auth service');

export class ItemService {
  static async create(payload: IItem): Promise<ApiResponse> {
    try {
      // Find user by email
      const itemExists = await Item.findOne({ name: payload.name });
      if (itemExists) {
        return {
          success: false,
          message: 'Item with this name already exists',
        };
      }

      const newItem = new Item(payload);
      await newItem.save();

      return {
        success: true,
        message: 'Item created successfully',
        data: newItem,
      };
    } catch (error) {
      logger.error('Create item error:', error);
      throw error;
    }
  }

  async getAll(): Promise<ApiResponse> {
    try {
      const items = await Item.find();
      return {
        success: true,
        message: 'Items retrieved successfully',
        data: items,
      };
    } catch (error) {
      logger.error('Get all items error:', error);
      throw error;
    }
  }

  async update(itemId: string, updateData: Partial<IItem>): Promise<ApiResponse> {
    try {
      const updatedItem = await Item.findByIdAndUpdate(itemId, updateData, { new: true });
      if (!updatedItem) {
        return {
          success: false,
          message: 'Item not found',
        };
      }
      return {
        success: true,
        message: 'Item updated successfully',
        data: updatedItem,
      };
    } catch (error) {
      logger.error('Update item error:', error);
      throw error;
    }
  }
}
