import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = createServer(app);

// ⚡ Socket.IO server
const io = new Server(server, {
  // In this setup, Vite proxies /socket.io → Express
  cors: {
    origin: "*", // safe for local dev; not recommended for production
    methods: ["GET", "POST"]
  }
});

// Track clients and emit newCube events
io.on('connection', (socket) => {
  console.log('🟢 Client connected:', socket.id);

  // Tell all clients to add a cube
  io.emit('newCube', { id: socket.id });

  socket.on('disconnect', () => {
    console.log('🔴 Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;

// Serve production build if needed
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/dist/index.html'));
  });
}

server.listen(PORT, () => {
  console.log(`✅ Express + Socket.IO running on http://localhost:${PORT}`);
});
