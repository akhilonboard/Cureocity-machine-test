import { Router } from 'express';

import { validationChecker } from '@/app/middleware/validation-checker.middleware';
import { authenticate, authorize } from '@/app/middleware/auth.middleware';
import { ItemController } from './item.controller';
import { ItemValidator } from './item.validation';

const router = Router();
router.use(authenticate);

router.post(
  '/',
  authorize(['items:create']),
  ItemValidator.validateCreate,
  validationChecker,
  ItemController.createItem,
);
router.get('/', authorize(['items:list']), new ItemController().getAllItems);
router.patch(
  '/:id',
  authorize(['items:update']),
  ItemValidator.validateUpdate,
  validationChecker,
  new ItemController().updateItem,
);

export { router as itemRouter };
