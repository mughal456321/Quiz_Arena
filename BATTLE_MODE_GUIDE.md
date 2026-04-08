# Battle Mode Quick Start Guide

## Prerequisites

- Node.js v14+
- MongoDB Atlas account (or local MongoDB)
- Two browser windows/devices for testing

## 1. Setup & Installation

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/quiz-arena
JWT_SECRET=your_super_secret_key_here
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
EOF

# Start backend (will seed database if needed)
npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
EOF

# Start frontend dev server
npm run dev
# App runs on http://localhost:5173
```

## 2. Testing Battle Mode Locally

### Using Two Browser Windows

**Window 1 (Player A):**

1. Open `http://localhost:5173`
2. Register / Login with user A
3. Navigate to "Battle Mode"
4. Select category (e.g., Mathematics)
5. Select difficulty (e.g., Medium)
6. Click "Create Battle"
7. Copy the 6-character invite code displayed
8. Share this code with Player B

**Window 2 (Player B):**

1. Open `http://localhost:5173` in new incognito/private window
2. Register / Login with user B (different account)
3. Navigate to "Battle Mode"
4. Paste invite code into "Join Battle" input
5. Click "Join Battle"
6. Wait for Player A to be notified
7. 3-second countdown will appear
8. Same questions appear for both players

### Playing the Battle

**During Gameplay:**

- Both players see the same 10 questions
- Click to select answer (A, B, C, or D)
- Cannot change answer once submitted
- Score updates in real-time
- Use emoji reactions (👍😅🔥🎉😎🤔) to taunt/celebrate
- After 10 questions, results display

**After Battle:**

- Winner/loser/draw determined
- ELO ratings calculated and updated
- Statistics saved to database
- Can return to lobby to play again

## 3. Testing Error Scenarios

### Test Invalid Invite Code

```
1. Player A creates battle
2. In Player B window, enter "INVALID" as code
3. Should see error: "Battle not found"
```

### Test Self-Play Prevention

```
1. Player A creates battle with code: ABC123
2. In same browser (Player A), try to join ABC123
3. Should see error: "Cannot play with yourself"
```

### Test Network Disconnect

```
1. During gameplay, disconnect WiFi/network
2. Socket should auto-reconnect when network restored
3. Battle state should resume
```

### Test Connection Persistence

```
1. Player A logs in (socket connects)
2. Navigate between pages
3. Socket should remain connected
4. Player A logs out (socket disconnects)
```

## 4. Monitoring & Debugging

### Backend Console Output

```
🔌 Client connected: [socket-id]
   User: username123 (user-id)
⚔️  Battle created: battle_XXX (ABCDEF)
✅ Player2 joined battle: battle_XXX
🎮 Battle started: battle_XXX
🏆 Winner: username123 (+35 ELO)
🏁 Battle ended: battle_XXX
❌ Client disconnected: [socket-id]
```

### Frontend DevTools

**Console Tab:**

- Check for socket connection messages
- Look for error events
- Verify event emissions

**Network Tab:**

- WebSocket connection should show "101 Switching Protocols"
- Look for socket.io messages

**Local Storage:**

- Check `accessToken` exists
- Verify user data saved

### Browser Network Inspector

```javascript
// In console, check socket status:
io.Socket.connected; // true/false

// See all socket event names:
io.Socket.eventNames();

// Listen to all events:
io.Socket.onevent = function (packet) {
  console.log("Event:", packet);
};
```

## 5. Database Validation

### Check Questions Exist

```javascript
// In MongoDB Compass or Atlas
use("quiz-arena");
db.questions.aggregate([
  { $group: { _id: "$category", count: { $sum: 1 } } },
  { $sort: { count: -1 } },
]);

// Should show 10 categories with 50+ questions each
```

### Check User Battles Stats

```javascript
db.users.findOne({ username: "player1" }, { battleStats: 1, eloRating: 1 });

// Should see battle stats updated after matches
```

## 6. Common Issues & Solutions

| Issue                      | Cause                  | Solution                                                            |
| -------------------------- | ---------------------- | ------------------------------------------------------------------- |
| "Battle not found"         | Invalid/expired code   | Both players must join within 5min                                  |
| Socket won't connect       | CORS misconfigured     | Check VITE_SOCKET_URL matches backend                               |
| No questions loading       | Database empty         | Run `npm run seed` on backend                                       |
| Opponent not seeing answer | Network lag            | Check browser DevTools Network tab                                  |
| ELO not updating           | User doc missing field | Run migration: `db.users.updateMany({}, {$set: {eloRating: 1600}})` |
| Same questions repeat      | Question count low     | Expand question database                                            |

## 7. Performance Testing

### Load Testing Multiple Battles

```bash
# Backend can handle ~100 concurrent battles
# Each battle takes ~3-5MB memory
# Typical battle duration: 5-10 minutes

# Monitor with:
node --inspect server.js
# Then open chrome://inspect
```

### Network Latency Testing

```
- Ideal: <100ms round trip time
- Acceptable: <300ms (slight delay visible)
- Poor: >500ms (noticeable synchronization issues)
```

## 8. Production Deployment

### Environment Variables

```env
# Production settings
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-domain.com
VITE_SOCKET_URL=https://your-domain.com:5000
JWT_SECRET=long_random_string_here
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
```

### Socket.io Production Setup

```javascript
// Use Redis adapter for multiple server instances
import { createAdapter } from "@socket.io/redis-adapter";
import { createClient } from "redis";

const pubClient = createClient();
const subClient = pubClient.duplicate();

io.adapter(createAdapter(pubClient, subClient));
```

### CORS for Production

```javascript
const io = new Server(httpServer, {
  cors: {
    origin: "https://your-domain.com",
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  },
});
```

## 9. Monitoring in Production

### Key Metrics

- Active battles (should grow during peak hours)
- Average battle duration
- Success rate (battles completed vs. abandoned)
- ELO rating distribution
- Network latency

### Alerts to Set

- Server memory > 80%
- Database connection failures
- Socket.io connection errors > 5%
- API response time > 1000ms

## 10. Performance Tips

1. **Enable Socket.io Compression**

   ```javascript
   compress: true; // Reduces message size
   ```

2. **Use Namespaces** (future enhancement)

   ```javascript
   io.of("/battle"); // Isolates battle events
   ```

3. **Implement Message Queuing**

   ```javascript
   // For high-load scenarios
   socketQueue = new PQueue({ concurrency: 10 });
   ```

4. **Cache Frequently Accessed Data**
   ```javascript
   // Cache user leaderboard rankings
   // Cache category statistics
   ```

---

## Testing Checklist

- [ ] Two browser windows can create & join battle
- [ ] Both see same questions in same order
- [ ] Answers register correctly
- [ ] Score updates in real-time
- [ ] Current question number shows accuracy
- [ ] Countdown displays before start
- [ ] Results show correct winner
- [ ] ELO ratings update in database
- [ ] Invalid codes show proper errors
- [ ] Socket reconnects on disconnect
- [ ] Emoji reactions appear on opponent side
- [ ] Page navigation doesn't disconnect socket
- [ ] Logout properly disconnects

## Support & Debugging

For issues, check:

1. **Backend Logs** - Look for 🔌, ⚔️, ✅ messages
2. **Browser Console** - Check for JavaScript errors
3. **Network Tab** - Verify WebSocket "101" response
4. **MongoDB** - Check user & battle documents
5. **Firebase/Auth** - Verify JWT token valid

---

Last Updated: 2024
Battle Mode Version: 1.0 Enhanced
