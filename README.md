# Quiz Arena

A full-stack quiz platform with real-time battles, progress tracking, and leaderboards.

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Zustand, Recharts
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Real-time**: Socket.io
- **Auth**: JWT + bcrypt

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

## Setup

### 1. Backend

```bash
cd backend
npm install
# Configure .env file (already created with defaults)
npm run seed  # Seeds database with questions
npm start     # Runs on port 5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev   # Runs on port 5173
```

## Features

- **Authentication**: JWT-based auth with refresh tokens
- **Quiz System**: 10 categories, 3 difficulty levels, timed questions
- **Battle Mode**: Real-time multiplayer with Socket.io
- **Progress Tracking**: Charts, history, badges
- **Leaderboards**: Global, weekly, and battle rankings
- **Admin Panel**: Manage questions and users

## Environment Variables

Backend (.env):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quiz-arena
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your-secret
JWT_REFRESH_SECRET=your-refresh-secret
```

## API Endpoints

- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/questions/categories` - List categories
- `POST /api/quiz/start` - Start quiz
- `POST /api/quiz/submit` - Submit quiz
- `POST /api/battle/create` - Create battle
- `GET /api/leaderboard/global` - Global leaderboard

## Demo Accounts

Create a new account via registration, or access admin at `/admin` (role: admin)
