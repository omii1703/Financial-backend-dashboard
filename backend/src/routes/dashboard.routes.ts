import { Router } from 'express';
import {
  getSummary,
  getTrends,
  getCategoryBreakdown,
} from '../controllers/dashboard.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();

// All dashboard routes require authentication
router.use(authenticate);

router.get('/summary', getSummary);
router.get('/trends', getTrends);
router.get('/category-breakdown', getCategoryBreakdown);

export default router;
