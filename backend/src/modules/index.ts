import { Router } from 'express';

import { authRouter } from './auth/auth.route';
import { itemRouter } from './item/item.route';
import { shoppingListRouter } from './shopping-list/shoping-list.route';
const router = Router();

router.use('/auth', authRouter);
router.use('/items', itemRouter);
router.use('/shopping-lists', shoppingListRouter);

export { router as routes };
