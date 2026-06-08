import { Router } from 'express';
import { body } from 'express-validator';
import {
  sendMessage,
  getConversation,
  getConversations,
} from '../controllers/messageController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(protect);

router.get('/conversations', getConversations);
router.get('/:userId', getConversation);
router.post('/', [body('receiver').notEmpty(), body('content').trim().notEmpty(), validate], sendMessage);

export default router;
