import { verifyAccessToken } from '../utils/jwt.js';

const rooms = new Map();

export const initVideoSocket = (io) => {
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error('Unauthorized'));
      socket.user = verifyAccessToken(token);
      next();
    } catch {
      next(new Error('Unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    socket.on('create-room', ({ roomId }, cb) => {
      rooms.set(roomId, { participants: [socket.id], host: socket.id });
      socket.join(roomId);
      cb?.({ success: true, roomId });
    });

    socket.on('join-room', ({ roomId }, cb) => {
      socket.join(roomId);
      const room = rooms.get(roomId) || { participants: [], host: socket.id };
      room.participants.push(socket.id);
      rooms.set(roomId, room);
      socket.to(roomId).emit('user-joined', { socketId: socket.id, userId: socket.user.id });
      cb?.({ success: true, roomId });
    });

    socket.on('offer', ({ roomId, offer }) => {
      socket.to(roomId).emit('offer', { offer, socketId: socket.id });
    });

    socket.on('answer', ({ roomId, answer }) => {
      socket.to(roomId).emit('answer', { answer, socketId: socket.id });
    });

    socket.on('ice-candidate', ({ roomId, candidate }) => {
      socket.to(roomId).emit('ice-candidate', { candidate, socketId: socket.id });
    });

    socket.on('toggle-camera', ({ roomId, enabled }) => {
      socket.to(roomId).emit('toggle-camera', { socketId: socket.id, enabled });
    });

    socket.on('toggle-microphone', ({ roomId, enabled }) => {
      socket.to(roomId).emit('toggle-microphone', { socketId: socket.id, enabled });
    });

    socket.on('leave-room', ({ roomId }) => {
      socket.leave(roomId);
      socket.to(roomId).emit('user-left', { socketId: socket.id });
    });

    socket.on('end-call', ({ roomId }) => {
      io.to(roomId).emit('call-ended', { roomId });
      rooms.delete(roomId);
    });

    socket.on('disconnect', () => {
      rooms.forEach((room, roomId) => {
        if (room.participants.includes(socket.id)) {
          socket.to(roomId).emit('user-left', { socketId: socket.id });
        }
      });
    });
  });
};
