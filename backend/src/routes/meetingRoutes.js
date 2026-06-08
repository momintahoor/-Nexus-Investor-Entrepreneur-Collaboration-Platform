import { Router } from 'express';
import { body } from 'express-validator';
import {
  createMeeting,
  getMeetings,
  acceptMeeting,
  rejectMeeting,
  deleteMeeting,
} from '../controllers/meetingController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(protect);

router.post(
  '/',
  [
    body('title').trim().notEmpty(),
    body('participant').notEmpty(),
    body('startTime').isISO8601(),
    body('endTime').isISO8601(),
    validate,
  ],
  createMeeting
);
router.get('/', getMeetings);
router.put('/:id/accept', acceptMeeting);
router.put('/:id/reject', rejectMeeting);
router.delete('/:id', deleteMeeting);

export default router;
