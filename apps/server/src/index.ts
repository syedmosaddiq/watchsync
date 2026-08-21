import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const PORT = process.env.PORT || 5001;

// In-memory room state store
const rooms = new Map<string, {
  roomId: string;
  videoId: string;
  isPlaying: boolean;
  currentTime: number;
  lastUpdated: number;
}>();

io.on('connection', (socket) => {
  console.log(`⚡ Connected: ${socket.id}`);

  socket.on('join-room', ({ roomId, username }) => {
    socket.join(roomId);
    console.log(`👤 ${username || socket.id} joined room: [${roomId}]`);

    // Create room state if doesn't exist
    if (!rooms.has(roomId)) {
      rooms.set(roomId, {
        roomId,
        videoId: 'dQw4w9WgXcQ',
        isPlaying: false,
        currentTime: 0,
        lastUpdated: Date.now(),
      });
    }

    // Send initial sync to joined user
    socket.emit('initial-sync', rooms.get(roomId));
  });

  socket.on('sync-action', ({ roomId, payload }) => {
    console.log(`▶️ Sync action in [${roomId}]:`, payload.action, `at ${payload.currentTime}s`);
    
    const room = rooms.get(roomId);
    if (room) {
      if (payload.action === 'PLAY') room.isPlaying = true;
      if (payload.action === 'PAUSE') room.isPlaying = false;
      if (payload.currentTime !== undefined) room.currentTime = payload.currentTime;
      if (payload.videoId) room.videoId = payload.videoId;
      room.lastUpdated = Date.now();
    }

    // Broadcast to everyone else in the room
    socket.to(roomId).emit('sync-action', payload);
  });

  socket.on('send-message', ({ roomId, message }) => {
    console.log(`💬 Message in [${roomId}]: ${message.sender}: ${message.text}`);
    io.to(roomId).emit('new-message', message);
  });

  socket.on('send-reaction', ({ roomId, reaction }) => {
    io.to(roomId).emit('new-reaction', reaction);
  });

  socket.on('disconnect', () => {
    console.log(`❌ Disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 WatchSync Server running on http://localhost:${PORT}`);
});