import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { config } from './config/config.js';
import GameService from './services/GameService.js';
import { setupSocketHandlers } from './handlers/socketHandlers.js';

const app = express();
const httpServer = createServer(app);

// Initialize Socket.IO with CORS
const io = new Server(httpServer, {
  cors: {
    origin: config.corsOrigin,
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Initialize game service
const gameService = new GameService();

// Setup socket handlers
setupSocketHandlers(io, gameService);

// Start server
httpServer.listen(config.port, () => {
  console.log(`🎮 Gaming Dashboard Server running on port ${config.port}`);
  console.log(`📡 Socket.IO ready for connections`);
  console.log(`🌍 Environment: ${config.environment}`);
});
