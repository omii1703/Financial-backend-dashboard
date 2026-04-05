import { Router } from 'express';
import {
  getUsers,
  getUser,
  updateUser,
  toggleStatus,
} from '../controllers/user.controller';
import { authenticate } from '../middleware/authenticate';
import { authorize } from '../middleware/authorize';
import { validate } from '../middleware/validate';
import { updateUserSchema } from '../schemas/user.schema';
import { Role } from '../types';

const router = Router();

// All user routes require authentication
router.use(authenticate);

router.get('/', authorize(Role.ADMIN, Role.ANALYST), getUsers);
router.get('/:id', getUser);
router.patch('/:id', validate(updateUserSchema), updateUser);
router.patch('/:id/toggle-status', authorize(Role.ADMIN), toggleStatus);

export default router;
