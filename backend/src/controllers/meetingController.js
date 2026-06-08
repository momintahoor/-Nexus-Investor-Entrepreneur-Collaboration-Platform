import Meeting from '../models/Meeting.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { checkConflict } from '../services/meetingService.js';
import crypto from 'crypto';

export const createMeeting = asyncHandler(async (req, res) => {
  const { title, description, participant, startTime, endTime } = req.body;

  if (new Date(startTime) >= new Date(endTime)) {
    throw new AppError('End time must be after start time', 400);
  }

  await checkConflict(req.user._id, new Date(startTime), new Date(endTime));
  await checkConflict(participant, new Date(startTime), new Date(endTime));

  const meeting = await Meeting.create({
    title,
    description,
    organizer: req.user._id,
    participant,
    startTime,
    endTime,
    roomId: crypto.randomBytes(8).toString('hex'),
  });

  await meeting.populate('organizer participant', 'name email role profileImage');
  res.status(201).json({ success: true, meeting });
});

export const getMeetings = asyncHandler(async (req, res) => {
  const meetings = await Meeting.find({
    $or: [{ organizer: req.user._id }, { participant: req.user._id }],
  })
    .populate('organizer participant', 'name email role profileImage')
    .sort({ startTime: 1 });

  res.json({ success: true, meetings });
});

export const acceptMeeting = asyncHandler(async (req, res) => {
  const meeting = await Meeting.findById(req.params.id);
  if (!meeting) throw new AppError('Meeting not found', 404);
  if (String(meeting.participant) !== String(req.user._id)) {
    throw new AppError('Only the participant can accept', 403);
  }

  await checkConflict(req.user._id, meeting.startTime, meeting.endTime, meeting._id);
  await checkConflict(meeting.organizer, meeting.startTime, meeting.endTime, meeting._id);

  meeting.status = 'Accepted';
  await meeting.save();
  await meeting.populate('organizer participant', 'name email role profileImage');
  res.json({ success: true, meeting });
});

export const rejectMeeting = asyncHandler(async (req, res) => {
  const meeting = await Meeting.findById(req.params.id);
  if (!meeting) throw new AppError('Meeting not found', 404);
  if (String(meeting.participant) !== String(req.user._id)) {
    throw new AppError('Only the participant can reject', 403);
  }

  meeting.status = 'Rejected';
  await meeting.save();
  res.json({ success: true, meeting });
});

export const deleteMeeting = asyncHandler(async (req, res) => {
  const meeting = await Meeting.findById(req.params.id);
  if (!meeting) throw new AppError('Meeting not found', 404);

  const isParticipant =
    String(meeting.organizer) === String(req.user._id) ||
    String(meeting.participant) === String(req.user._id);

  if (!isParticipant) throw new AppError('Forbidden', 403);

  await meeting.deleteOne();
  res.json({ success: true, message: 'Meeting deleted' });
});
