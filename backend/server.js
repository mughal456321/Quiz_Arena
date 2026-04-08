import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import questionRoutes from './routes/questions.js';
import quizRoutes from './routes/quiz.js';
import battleRoutes from './routes/battles.js';
import leaderboardRoutes from './routes/leaderboard.js';
import adminRoutes from './routes/admin.js';

import { setupSocket } from './socket/index.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);

// Allowed origins for CORS - LOCAL DEVELOPMENT ONLY
const allowedOrigins = [
  'http://localhost:5173',      // Frontend dev
  'http://localhost:3000',      // Alternative port
  'http://127.0.0.1:5173',      // Loopback
];

const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }
});

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/battle', battleRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorHandler);

export { io };

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://haroonmughal3539_db_user:3539mughal@campus-battle-arena.precx4e.mongodb.net/?appName=campus-battle-arena';

console.log('🔄 Attempting to connect to MongoDB...');
console.log('📍 MongoDB URI:', MONGODB_URI.split('@')[0] + '@*****.mongodb.net');

mongoose.connect(MONGODB_URI, {
  retryWrites: true,
  w: 'majority',
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
  .then(() => {
    console.log('✅ Connected to MongoDB successfully!');
    setupSocket(io);
    httpServer.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📱 Frontend should connect to: http://localhost:${PORT}/api`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed!');
    console.error('Error:', err.message);
    console.error('\n⚠️  SOLUTION: You need to whitelist your IP in MongoDB Atlas');
    console.error('   1. Go to: https://www.mongodb.com/cloud/atlas');
    console.error('   2. Go to: Security → Network Access');
    console.error('   3. Click "Add IP Address"');
    console.error('   4. Add your current IP or use 0.0.0.0/0 for development\n');
    process.exit(1);
  });
