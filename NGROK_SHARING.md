# Sharing Quiz Arena via ngrok with Friends

Guide to properly share your app with friends/testers using ngrok.

---

## ✅ Issue Fixed

Updated frontend to use backend ngrok URL instead of localhost proxy, which wasn't working for remote users.

- `api.js` now reads `VITE_API_URL` environment variable
- `socket.js` now reads `VITE_SOCKET_URL` environment variable
- Backend now correctly set to port 8080

---

## 🚀 Setup for Sharing (4 Simple Steps)

### Step 1: Start Backend (Terminal 1)

```bash
cd backend
npm start
# Should show: "Server running on port 8080"
```

### Step 2: Start Frontend Dev Server (Terminal 2)

```bash
cd frontend
npm run dev
# Should show: "Local: http://localhost:5173"
```

### Step 3: Start ngrok for BACKEND (Terminal 3)

```bash
ngrok http 8080
```

**Important:** Copy the backend ngrok URL shown, e.g.:

```
Forwarding: https://YOUR-BACKEND-URL.ngrok-free.dev → http://localhost:8080
```

### Step 4: Start ngrok for FRONTEND (Terminal 4)

```bash
ngrok http 5173
```

**Important:** Copy the frontend ngrok URL shown, e.g.:

```
Forwarding: https://YOUR-FRONTEND-URL.ngrok-free.dev → http://localhost:5173
```

---

## 🔌 Update Configuration

### Option A: Environment Variables (RECOMMENDED)

#### For Local Testing

No changes needed, everything works with localhost.

#### For Sharing via ngrok

Create `.env.local` in frontend folder:

```bash
# frontend/.env.local

VITE_API_URL=https://YOUR-BACKEND-URL.ngrok-free.dev
VITE_SOCKET_URL=https://YOUR-BACKEND-URL.ngrok-free.dev
```

Replace `YOUR-BACKEND-URL` with your actual ngrok backend URL from Terminal 3.

Then restart frontend:

```bash
npm run dev
```

### Option B: Edit `.env.ngrok`

Update the `.env.ngrok` file:

```bash
VITE_API_URL=https://YOUR-BACKEND-URL.ngrok-free.dev
VITE_SOCKET_URL=https://YOUR-BACKEND-URL.ngrok-free.dev
```

---

## 📱 Share Frontend URL with Friends

Once configured, share this URL:

```
https://YOUR-FRONTEND-URL.ngrok-free.dev
```

Your friend can now:

1. Open the URL in their browser
2. Sign up with their account
3. Play quiz battles with data syncing to your MongoDB
4. Test multiplayer features in real-time

---

## ✅ Testing Checklist

Before sharing with friend:

- [ ] Backend running: `npm start`
- [ ] Frontend running: `npm run dev`
- [ ] ngrok backend tunnel active
- [ ] ngrok frontend tunnel active
- [ ] `.env.local` updated with backend URL
- [ ] Frontend restarted
- [ ] Open frontend ngrok URL in browser
- [ ] Sign up works (no SSL errors)
- [ ] Login works
- [ ] Can start quiz
- [ ] Socket connection works (check DevTools → Network → WS)

---

## 🆘 If Friend Still Can't Login/Register

### Check 1: Are BOTH ngrok tunnels running?

```bash
# Terminal 3: Check backend ngrok
ngrok http 8080

# Terminal 4: Check frontend ngrok
ngrok http 5173
```

### Check 2: Did you update .env.local correctly?

```bash
# frontend/.env.local should have:
VITE_API_URL=https://YOUR-BACKEND-ngrok-free.dev
VITE_SOCKET_URL=https://YOUR-BACKEND-ngrok-free.dev
```

NOT localhost, NOT the frontend ngrok URL!

### Check 3: Did you restart the frontend dev server?

```bash
# Kill with Ctrl+C
npm run dev
```

### Check 4: Check Browser Console

When friend opens the app:

1. Open F12 (DevTools)
2. Go to Console tab
3. Should see NO red errors
4. Should see socket connection log

### Check 5: Test from YOUR Browser First

Before sharing with friend:

1. Open the **frontend** ngrok URL
2. Try to sign up
3. Must work without SSL errors
4. If it works for you, it will work for them!

---

## 🔄 If URL Changes

Every time you restart ngrok, you get a NEW URL:

```bash
# Old URL expires
# New URL from ngrok:
https://NEW-FRONTEND-URL.ngrok-free.dev

# Share new URL with friends
```

**Optional:** Get permanent ngrok URL with ngrok Pro (paid):

- Same URL every time
- Better for sharing
- ~$10/month

---

## 📊 Architecture for Sharing

```
Friend's Browser (Mobile/Desktop)
    ↓
    └─ HTTPS → ngrok frontend tunnel
                    ↓
                Your Computer (Frontend Dev Server)
                    ↓
                Vite (reads VITE_API_URL env var)
                    ↓
                    └─ HTTPS → ngrok backend tunnel
                                   ↓
                            Your Computer (Backend)
                                   ↓
                            MongoDB Atlas (Database)
```

---

## 💡 Pro Tips

### Test on Multiple Devices

```bash
# Your current setup works on:
✅ Friends' phones
✅ Different computers
✅ Different WiFi networks
✅ LTE/cellular data

Just share the frontend ngrok URL!
```

### Quick Sharing Checklist

- [ ] Copy frontend ngrok URL
- [ ] Send to friend via WhatsApp, Discord, etc.
- [ ] Friend opens URL
- [ ] Should work immediately

### If Issues Persist

1. **Check ngrok logs:**

   ```bash
   # Terminal with ngrok running
   # Should show successful HTTP requests
   ```

2. **Check browser network:**
   - F12 → Network tab
   - Try signing up
   - Watch network requests
   - Should see POST to `/api/auth/register`
   - Should return 200 or 201

3. **Check backend logs:**

   ```bash
   # Terminal with backend running
   # Should show incoming API requests
   # Should show MongoDB queries
   ```

4. **Verify MongoDB connection:**
   - Check MongoDB Atlas dashboard
   - Ensure IP whitelist includes your computer
   - Should allow 0.0.0.0/0 for testing

---

## 🎯 Summary

**What was wrong:**

- Frontend tried to call `/api` which mapped to localhost β€" didn't work for remote users
- Proxy only works for localhost, not ngrok access

**What's fixed:**

- Frontend now reads `VITE_API_URL` from environment variables
- Can point to any backend URL (ngrok, production, etc.)
- Remote users can now call your backend via ngrok

**To share:**

1. Update `.env.local` with backend ngrok URL
2. Restart frontend
3. Share frontend ngrok URL with friends
4. They can now sign up and play!

---

## 📝 Environment Variables Reference

### For Localhost Development (Default)

```bash
# No env variables needed, defaults work:
# API: http://localhost:8080
# Socket: http://localhost:8080
```

### For ngrok Sharing

```bash
# frontend/.env.local
VITE_API_URL=https://YOUR-BACKEND-ngrok-free.dev
VITE_SOCKET_URL=https://YOUR-BACKEND-ngrok-free.dev
```

### For Production Deployment

```bash
# Vercel/Production environment
VITE_API_URL=https://api.yourdomain.com
VITE_SOCKET_URL=https://api.yourdomain.com
```

---

## ✨ Next Steps

Once sharing works:

1. **Get feedback** from friends testing
2. **Fix bugs** they find
3. **Deploy properly** when ready (see [DEPLOYMENT.md](DEPLOYMENT.md))
4. **Use production domain** instead of ngrok

Enjoy sharing! 🎉
