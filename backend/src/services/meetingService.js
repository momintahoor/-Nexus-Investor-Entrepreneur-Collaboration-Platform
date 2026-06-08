import Meeting from '../models/Meeting.js';
import { AppError } from '../utils/AppError.js';

export const checkConflict = async (userId, startTime, endTime, excludeId = null) => {
  const query = {
    $or: [{ organizer: userId }, { participant: userId }],
    status: { $in: ['Pending', 'Accepted'] },
    startTime: { $lt: endTime },
    endTime: { $gt: startTime },
  };

  if (excludeId) {
    query._id = { $ne: excludeId };
  }

  const conflict = await Meeting.findOne(query);
  if (conflict) {
    throw new AppError('Scheduling conflict detected', 409);
  }
};
