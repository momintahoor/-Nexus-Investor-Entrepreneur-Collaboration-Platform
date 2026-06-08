import { Router } from 'express';
import { body } from 'express-validator';
import {
  sendRequest,
  getRequests,
  respondToRequest,
} from '../controllers/collaborationController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(protect);

router.post('/', [body('receiver').notEmpty(), body('message').trim().notEmpty(), validate], sendRequest);
router.get('/', getRequests);
router.put('/:id/respond', [body('status').isIn(['accepted', 'declined']), validate], respondToRequest);

export default router;
