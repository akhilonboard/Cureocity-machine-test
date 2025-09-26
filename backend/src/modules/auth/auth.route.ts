import { Router } from 'express';

import { validationChecker } from '@/app/middleware/validation-checker.middleware';

import { AuthController } from './auth.controller';
import { AuthValidator } from './auth.validation';
import { authenticate, authorize } from '@/app/middleware/auth.middleware';

const router = Router();

router.post('/login', AuthValidator.validateLogin, validationChecker, AuthController.login);
router.post(
  '/register',
  AuthValidator.validateRegister,
  validationChecker,
  AuthController.register,
);

router.post(
  '/register/members',
  authenticate,
  authorize(['members:create']),
  AuthValidator.validateRegister,
  validationChecker,
  AuthController.registerMember,
);

router.get('/members', authenticate, authorize(['members:list']), AuthController.listMembers);
router.patch(
  '/members/:id',
  authenticate,
  authorize(['members:update']),
  AuthValidator.validateMemberUpdate,
  validationChecker,
  AuthController.updateMember,
);

export { router as authRouter };
