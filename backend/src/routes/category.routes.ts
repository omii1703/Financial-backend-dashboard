import { Router } from 'express';
import { getCategories, createCategory } from '../controllers/category.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();

// All category routes require authentication
router.use(authenticate);

router.get('/', getCategories);
router.post('/', createCategory);

export default router;
