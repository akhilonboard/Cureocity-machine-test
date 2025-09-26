import { Router } from 'express';

import { validationChecker } from '@/app/middleware/validation-checker.middleware';
import { authenticate, authorize } from '@/app/middleware/auth.middleware';
import { ShoppingController } from './shoping-list.controller';
import { ShoppingListValidator } from './shoping-list.validation';

const router = Router();
router.use(authenticate);

router.post(
  '/',
  authorize(['shopping-lists:create']),
  ShoppingListValidator.validateCreate,
  validationChecker,
  ShoppingController.createItem,
);

router.get('/', authorize(['shopping-lists:list']), new ShoppingController().getAllItems);

router.patch(
  '/:id',
  authorize(['shopping-lists:update']),
  ShoppingListValidator.validateUpdate,
  validationChecker,
  new ShoppingController().updateItem,
);

router.delete('/:id', authorize(['shopping-lists:delete']), new ShoppingController().deleteItem);

export { router as shoppingListRouter };
