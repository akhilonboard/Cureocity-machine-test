import { getLogger } from '@/app/config/logger.config';
import { IShoppingList, ShoppingList } from '@/db/models/ShoppingList';
import { ApiResponse } from '@/types';

const logger = getLogger('auth service');

export class ShoppingListService {
  static async create(data: IShoppingList): Promise<ApiResponse> {
    try {
      const newList = await ShoppingList.create(data);
      return {
        success: true,
        message: 'Shopping list created successfully',
        data: newList,
      };
    } catch (error) {
      logger.error('Create shopping list service error:', error);
      return {
        success: false,
        message: 'Failed to create shopping list',
      };
    }
  }

  static async getAll(): Promise<ApiResponse> {
    try {
      const lists = await ShoppingList.find().populate('assignedTo', 'email name');
      return {
        success: true,
        message: 'Shopping lists retrieved successfully',
        data: lists,
      };
    } catch (error) {
      logger.error('Get all shopping lists service error:', error);
      return {
        success: false,
        message: 'Failed to retrieve shopping lists',
      };
    }
  }

  static async update(id: string, data: Partial<IShoppingList>): Promise<ApiResponse> {
    try {
      const updatedList = await ShoppingList.findByIdAndUpdate(id, data, { new: true });
      if (!updatedList) {
        return {
          success: false,
          message: 'Shopping list not found',
        };
      }
      return {
        success: true,
        message: 'Shopping list updated successfully',
        data: updatedList,
      };
    } catch (error) {
      logger.error('Update shopping list service error:', error);
      return {
        success: false,
        message: 'Failed to update shopping list',
      };
    }
  }

  static async delete(id: string): Promise<ApiResponse> {
    try {
      const deletedList = await ShoppingList.findByIdAndDelete(id);
      if (!deletedList) {
        return {
          success: false,
          message: 'Shopping list not found',
        };
      }
      return {
        success: true,
        message: 'Shopping list deleted successfully',
      };
    } catch (error) {
      logger.error('Delete shopping list service error:', error);
      return {
        success: false,
        message: 'Failed to delete shopping list',
      };
    }
  }
}
