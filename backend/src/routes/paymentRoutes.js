import { Router } from 'express';
import { body } from 'express-validator';
import {
  deposit,
  withdraw,
  transfer,
  getPaymentHistory,
} from '../controllers/paymentController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(protect);

router.post('/deposit', [body('amount').isFloat({ min: 1 }), validate], deposit);
router.post('/withdraw', [body('amount').isFloat({ min: 1 }), validate], authorize('investor'), withdraw);
router.post(
  '/transfer',
  [body('amount').isFloat({ min: 1 }), body('receiver').notEmpty(), validate],
  transfer
);
router.get('/history', getPaymentHistory);

export default router;
