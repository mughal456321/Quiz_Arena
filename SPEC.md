# Quiz Arena - Technical Specification

## Project Overview
- **Project Name**: Quiz Arena
- **Type**: Full-stack Web Application (Quiz Platform with Real-time Battles)
- **Core Functionality**: An immersive quiz platform where users can take quizzes across various categories, compete in real-time battles, track their progress, and climb leaderboards
- **Target Users**: Students, trivia enthusiasts, competitive learners

---

## Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (Access + Refresh tokens)
- **Password Hashing**: bcryptjs
- **Real-time**: Socket.io
- **Validation**: Joi
- **Security**: Helmet, express-rate-limit, CORS

---

## Design System

### Color Palette
```css
--bg-primary: #0a0a0f
--bg-secondary: #12121a
--bg-card: #1a1a24
--bg-card-hover: #22222e
--accent-blue: #00D4FF
--accent-purple: #7C3AED
--accent-green: #10B981
--accent-red: #EF4444
--accent-yellow: #F59E0B
--text-primary: #ffffff
--text-secondary: #a0a0b0
--text-muted: #606070
--border: #2a2a3a
--glass: rgba(26, 26, 36, 0.7)
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold (700), Semibold (600)
- **Body**: Regular (400), Medium (500)
- **Sizes**: 
  - H1: 2.5rem (40px)
  - H2: 2rem (32px)
  - H3: 1.5rem (24px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)

### UI Components
- Glassmorphism cards with backdrop blur
- Gradient buttons (blue to purple)
- Neon glow effects on hover
- Smooth micro-animations on all interactions
- Skeleton loaders during data fetch

---

## Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  username: String (unique),
  email: String (unique),
  passwordHash: String,
  avatar: String (URL or default),
  bio: String,
  xp: Number (default: 0),
  level: Number (default: 1),
  streak: { current: Number, longest: Number, lastActive: Date },
  badges: [String],
  eloRating: Number (default: 1000),
  battleStats: { wins: Number, losses: Number, draws: Number },
  role: String (default: 'user', enum: ['user', 'admin']),
  createdAt: Date,
  lastLogin: Date
}
```

### Question Model
```javascript
{
  _id: ObjectId,
  category: String (enum: categories),
  difficulty: String (enum: ['easy', 'medium', 'hard']),
  topic: String,
  questionText: String,
  options: [String] (4 items for MCQ),
  correctAnswer: String (or index),
  explanation: String,
  type: String (enum: ['mcq', 'truefalse', 'fillblank']),
  createdAt: Date
}
```

### QuizSession Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  category: String,
  difficulty: String,
  questions: [{ questionId: ObjectId, userAnswer: String, isCorrect: Boolean }],
  score: Number,
  totalQuestions: Number,
  timeTaken: Number (seconds),
  xpEarned: Number,
  completedAt: Date,
  passed: Boolean
}
```

### Battle Model
```javascript
{
  _id: ObjectId,
  player1: ObjectId (ref: User),
  player2: ObjectId (ref: User),
  category: String,
  difficulty: String,
  questions: [ObjectId],
  player1Answers: [{ questionId: ObjectId, answer: String, time: Number }],
  player2Answers: [{ questionId: ObjectId, answer: String, time: Number }],
  player1Score: Number,
  player2Score: Number,
  winner: ObjectId (ref: User),
  status: String (enum: ['waiting', 'active', 'completed']),
  startedAt: Date,
  completedAt: Date
}
```

### Notification Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  type: String (enum: ['battle_invite', 'badge', 'streak', 'leaderboard']),
  title: String,
  message: String,
  read: Boolean (default: false),
  data: Object,
  createdAt: Date
}
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/stats` - Get user statistics
- `GET /api/users/activity` - Get recent activity

### Questions
- `GET /api/questions/random` - Get random questions for quiz
- `GET /api/questions/categories` - Get categories with counts

### Quiz Sessions
- `POST /api/quiz/start` - Start a quiz session
- `POST /api/quiz/submit` - Submit quiz answers
- `GET /api/quiz/history` - Get quiz history
- `GET /api/quiz/:id` - Get specific quiz result

### Battles
- `POST /api/battle/create` - Create battle
- `POST /api/battle/join` - Join battle
- `GET /api/battle/history` - Get battle history
- `GET /api/battle/:id` - Get battle details

### Leaderboards
- `GET /api/leaderboard/global` - Global XP leaderboard
- `GET /api/leaderboard/weekly` - Weekly leaderboard
- `GET /api/leaderboard/category/:cat` - Category leaderboard
- `GET /api/leaderboard/battle` - Battle ELO leaderboard

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `POST /api/admin/questions` - Add question
- `PUT /api/admin/questions/:id` - Update question
- `DELETE /api/admin/questions/:id` - Delete question
- `GET /api/admin/users` - List users
- `PUT /api/admin/users/:id` - Update user

---

## Socket.io Events

### Client -> Server
- `join_battle` - Join a battle room
- `leave_battle` - Leave battle room
- `battle_answer` - Submit answer during battle
- `ready` - Player ready in lobby
- `emoji` - Send emoji reaction

### Server -> Client
- `battle_start` - Battle has started
- `question_sync` - Sync question to all players
- `opponent_progress` - Opponent answered
- `battle_end` - Battle completed
- `leaderboard_update` - Real-time leaderboard update
- `notification` - New notification received

---

## Pages & Routes

### Public Routes
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page
- `/forgot-password` - Password recovery

### Protected Routes (User)
- `/dashboard` - Main dashboard
- `/quiz` - Quiz categories selection
- `/quiz/:category` - Quiz setup
- `/quiz/:category/play` - Quiz gameplay
- `/quiz/:category/result` - Quiz result
- `/battle` - Battle mode lobby
- `/battle/:id` - Active battle
- `/battle/history` - Battle history
- `/progress` - Progress analytics
- `/leaderboard` - Leaderboards
- `/profile` - User profile
- `/notifications` - Notifications

### Admin Routes
- `/admin` - Admin dashboard
- `/admin/questions` - Question management
- `/admin/users` - User management

---

## Features Implementation Details

### Quiz Engine
1. Random question selection from DB (10-20 per quiz)
2. Timer per question (15s/30s/60s configurable)
3. Immediate feedback with animations
4. Flag/bookmark questions for review
5. XP calculation: base * difficulty multiplier
6. Skip functionality with review at end

### Battle Mode
1. Matchmaking by ELO rating (similar ±200)
2. Same questions for both players
3. Real-time score sync
4. Emoji reactions
5. ELO calculation: K-factor based

### Level System
- Level 1: 0 XP (Beginner)
- Level 2: 100 XP
- Level 3: 300 XP
- Level 4: 600 XP
- Level 5: 1000 XP
- Each subsequent: +500 XP

### Achievements (20+)
1. First Quiz - Complete first quiz
2. Quick Learner - Complete 5 quizzes
3. Quiz Master - Complete 50 quizzes
4. Streak Starter - 3 day streak
7. Week Warrior - 7 day streak
8. Month Master - 30 day streak
9. Battle Ready - First battle
10. Battle Champion - 10 battles won
11. Category Expert - 100% in category
12. Perfect Score - 100% on quiz
13. Speed Demon - Complete quiz under time
14. Night Owl - Quiz at night
15. Early Bird - Quiz in morning
16. Social Butterfly - 5 battles
17. Top 10 - Reach leaderboard top 10
18. Category Master - Complete category
19. Hard Mode - Complete hard quiz
20. Perfectionist - No wrong answers

---

## Acceptance Criteria

### Authentication
- [ ] Users can register with validation
- [ ] Users can login and receive JWT
- [ ] Tokens refresh automatically
- [ ] Protected routes redirect to login

### Dashboard
- [ ] Shows personalized welcome
- [ ] Displays quick stats
- [ ] Shows recent activity
- [ ] Daily challenge available

### Quiz
- [ ] Can select category and difficulty
- [ ] Questions load randomly
- [ ] Timer counts down with animation
- [ ] Immediate feedback on answers
- [ ] Results show with XP earned

### Battle
- [ ] Can create/join battles
- [ ] Real-time sync between players
- [ ] Score updates live
- [ ] Winner announced with ELO change

### Progress
- [ ] Charts display correctly
- [ ] History is filterable
- [ ] Weak topics identified
- [ ] Streaks tracked

### Leaderboard
- [ ] Shows top 10 users
- [ ] Updates in real-time
- [ ] Shows user's rank even if outside top 10

### Admin
- [ ] Can manage questions
- [ ] Can view/manage users
- [ ] Stats dashboard works
