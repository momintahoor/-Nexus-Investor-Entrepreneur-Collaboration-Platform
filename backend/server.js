import http from 'http';
import { Server } from 'socket.io';
import app from './src/app.js';
import { connectDB } from './src/config/db.js';
import { env } from './src/config/env.js';
import { initVideoSocket } from './src/sockets/videoSocket.js';

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: [env.clientUrl, 'https://nexus-iota-five.vercel.app'],
    credentials: true,
  },
});

initVideoSocket(io);

const start = async () => {
  await connectDB();
  server.listen(env.port, () => {
    console.log(`Nexus API running on port ${env.port}`);
  });
};

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
