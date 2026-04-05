import { Router } from 'express';
import {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord,
} from '../controllers/record.controller';
import { authenticate } from '../middleware/authenticate';
import { authorize } from '../middleware/authorize';
import { validate } from '../middleware/validate';
import { createRecordSchema, updateRecordSchema } from '../schemas/record.schema';
import { Role } from '../types';

const router = Router();

// All record routes require authentication
router.use(authenticate);

/**
 * @swagger
 * /records:
 *   get:
 *     summary: Retrieve list of records with filters and pagination
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *       - in: query
 *         name: type
 *         schema: { type: string, enum: [INCOME, EXPENSE, TRANSFER] }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *         description: Search by description
 *       - in: query
 *         name: startDate
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: endDate
 *         schema: { type: string, format: date }
 *     responses:
 *       200:
 *         description: List of records
 */
router.get('/', authorize(Role.ADMIN, Role.ANALYST), getRecords);

/**
 * @swagger
 * /records:
 *   post:
 *     summary: Create a new financial record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Record'
 *     responses:
 *       201:
 *         description: Record successfully created
 */
router.post('/', authorize(Role.ADMIN, Role.ANALYST), validate(createRecordSchema), createRecord);

router.get('/:id', authorize(Role.ADMIN, Role.ANALYST), getRecord);
router.patch('/:id', authorize(Role.ADMIN, Role.ANALYST), validate(updateRecordSchema), updateRecord);
router.put('/:id', authorize(Role.ADMIN, Role.ANALYST), validate(updateRecordSchema), updateRecord);

/**
 * @swagger
 * /records/{id}:
 *   delete:
 *     summary: Soft delete a record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Record successfully deleted
 */
router.delete('/:id', authorize(Role.ADMIN), deleteRecord);

export default router;
