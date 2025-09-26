import { body } from 'express-validator';

export class ShoppingListValidator {
  // Validation middleware
  static validateCreate = [
    body('name')
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage('Name cannot exceed 50 characters'),
    body('description')
      .optional()
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage('Description cannot exceed 200 characters'),
    body('items').isArray().withMessage('Items must be an array'),
    body('assignedTo').isMongoId().withMessage('Assigned to must be a valid user ID'),
  ];

  static validateUpdate = [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage('Name cannot exceed 50 characters'),
    body('description')
      .optional()
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage('Description cannot exceed 200 characters'),
    body('items').optional().isArray().withMessage('Items must be an array'),
    body('assignedTo').optional().isMongoId().withMessage('Assigned to must be a valid user ID'),
  ];
}
