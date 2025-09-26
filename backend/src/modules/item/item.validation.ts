import { body } from 'express-validator';

export class ItemValidator {
  // Validation middleware
  static validateCreate = [
    body('name')
      .trim()
      .isLength({ min: 1, max: 50 })
      .withMessage('Name is required and cannot exceed 50 characters'),
    body('description')
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage('Description is required and cannot exceed 200 characters'),
    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price is required and must be a non-negative number'),
    body('imageUrl')
      .trim()
      .isURL()
      .withMessage('Image URL is required and must be a valid URL')
      .matches(/^https?:\/\/.+\.(jpg|jpeg|png|webp|avif|gif|svg)$/)
      .withMessage('Please enter a valid image URL'),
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
    body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
    body('imageUrl')
      .optional()
      .trim()
      .isURL()
      .withMessage('Image URL must be a valid URL')
      .matches(/^https?:\/\/.+\.(jpg|jpeg|png|webp|avif|gif|svg)$/)
      .withMessage('Please enter a valid image URL'),
  ];
}
