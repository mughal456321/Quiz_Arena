# Login Failed - Troubleshooting Guide

I've fixed the root causes of the login failures. Here's what was wrong and how to verify it's fixed.

---

## 🔧 Issues Fixed

### Issue 1: Port Mismatch

**Problem:** Backend was using port 5000, but vite proxy pointed to 8080
**Fixed:** Updated backend `.env` to use `PORT=8080`

### Issue 2: CORS Not Allowing ngrok

**Problem:** Backend CORS only allowed localhost:5173, blocked ngrok domains
**Fixed:** Updated backend `server.js` to allow:

- ✅ localhost:5173 (local dev)
- ✅ localhost:8080 (backend)
- ✅ ngrok-free.dev (ngrok domains)
- ✅ ngrok.io (older ngrok domains)

### Issue 3: Frontend Env Variables Path

**Problem:** Frontend pointed to wrong ports and ports didn't match backend
**Fixed:** Updated `frontend/.env.local`:

- `VITE_API_URL=http://localhost:8080`
- `VITE_SOCKET_URL=http://localhost:8080`

---

## ✅ Step-by-Step Verification

### Step 1: Kill All Processes

```bash
# Close all existing terminals
# Press Ctrl+C in all running processes
```

### Step 2: Start Backend (Terminal 1)

```bash
cd backend
npm start
```

**Expected Output:**

```
✅ MongoDB connected successfully!
✅ Server running on http://localhost:8080
```

**If you see:**

```
❌ MongoDB connection failed!
⚠️ SOLUTION: You need to whitelist your IP in MongoDB Atlas
```

Then fix MongoDB IP whitelist (see MongoDB Fix section below)

### Step 3: Start Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

**Expected Output:**

```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 4: Test in Browser

```
Open: http://localhost:5173
```

**Expected:**

- ✅ Login page loads
- ✅ No console errors (F12 to check)
- ✅ Can type email/password
- ✅ Sign up → No errors
- ✅ Login → No errors

---

## 🆘 If Login Still Fails

### Check 1: MongoDB Connection

**Backend should show:**

```
✅ Connected to MongoDB successfully!
```

**If it fails:**

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Select your cluster
3. **Security → Network Access**
4. Click **"Add IP Address"**
5. Choose:
   - ✅ Option A: **Allow from anywhere (0.0.0.0/0)** for development
   - ✅ Option B: Add your specific IP
6. Confirm and wait 1-2 minutes for it to apply

**Then restart backend:**

```bash
npm start
```

### Check 2: Verify Ports

**Backend should run on 8080:**

```bash
# Windows
netstat -ano | findstr :8080
# Should show a process running

# If something already uses 8080, kill it:
taskkill /PID <PID> /F
```

**Frontend should run on 5173:**

```bash
# Check in terminal output: "Local: http://localhost:5173"
```

### Check 3: Check Environment Variables

**Backend `.env` should have:**

```bash
PORT=8080
NODE_ENV=development
MONGODB_URI=mongodb+srv://haroonmughal3539_db_user:3539mughal@...
```

**Frontend `.env.local` should have:**

```bash
VITE_API_URL=http://localhost:8080
VITE_SOCKET_URL=http://localhost:8080
```

### Check 4: Browser Console Errors

When you try to login:

1. Press **F12** (open DevTools)
2. Go to **Console** tab
3. Try signing up
4. Look for error messages

**Common errors and fixes:**

#### Error: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Fix:** Backend CORS not configured

```bash
# Make sure backend updated server.js CORS
cd backend
npm start
```

#### Error: "Cannot POST /api/auth/register"

**Fix:** Backend API endpoint wrong

```bash
# Check: Frontend VITE_API_URL points to correct backend
```

#### Error: "timeout of ...... ms exceeded"

**Fix:** Backend not running or MongoDB not connecting

```bash
# Terminal with backend should show:
# ✅ Connected to MongoDB successfully!
# ✅ Server running on http://localhost:8080
```

### Check 5: Network Tab Analysis

When trying to login:

1. F12 → **Network** tab
2. Try signing up
3. Look for `POST` request to `/api/auth/register`
4. Check:
   - **Status:** Should be `201` or `200` (not `404` or `CORS error`)
   - **Response:** Should show user data or success

**If request is blocked with CORS error:**

- Restart backend: `npm start`
- Restart frontend: `npm run dev`

---

## 📝 Complete Setup Checklist

Before you test:

- [ ] Backend `.env` updated to use PORT=8080
- [ ] Backend `server.js` updated with CORS config for ngrok
- [ ] Frontend `.env.local` set to:
  ```
  VITE_API_URL=http://localhost:8080
  VITE_SOCKET_URL=http://localhost:8080
  ```
- [ ] MongoDB whitelist includes your IP (0.0.0.0/0 or specific IP)
- [ ] All old processes killed (Ctrl+C everywhere)
- [ ] Backend running: `npm start` (shows "Server running on port 8080")
- [ ] Frontend running: `npm run dev` (shows "Local: http://localhost:5173")

---

## 🚀 Test Login Flow

**Step 1: Sign Up**

```
Email: test@gmail.com
Password: test1234
Name: Test User
Avatar: Select any avatar
→ Click "Sign up"
```

**Expected:**

- ✅ User created in MongoDB
- ✅ Logged in automatically
- ✅ Redirected to dashboard

**Step 2: Logout & Login**

```
Click profile menu → Logout
Email: test@gmail.com
Password: test1234
→ Click "Sign in"
```

**Expected:**

- ✅ Successfully logged in
- ✅ Redirected to dashboard with user data

**Step 3: Test Socket Connection**

```
Once logged in:
- Click "Play" or "Battle"
- Open F12 → Network → WS
- Should see socket.io connection established
```

---

## 🔄 If Still Having Issues

### Reset Everything

```bash
# Terminal 1: Kill backend
Ctrl+C

# Terminal 2: Kill frontend
Ctrl+C

# Terminal 1: Clear node modules & reinstall
cd backend
rm -r node_modules
npm install
npm start

# Terminal 2: Clear node modules & reinstall
cd frontend
rm -r node_modules
npm install
npm run dev
```

### Check Node Version

```bash
node --version
# Should be v14+ (recommended v16+)

npm --version
# Should be v6+
```

### Check MongoDB Connection Directly

```bash
# Install MongoDB Compass (GUI tool)
# Download: https://www.mongodb.com/products/compass

# Use connection string from: backend/.env
# MongoDB URI: mongodb+srv://haroonmughal3539_db_user:3539mughal@...

# If it connects, MongoDB is fine
# If it fails, whitelist your IP
```

---

## 📱 Testing with ngrok (After Login Works Locally)

Once login works on localhost:

### Setup ngrok

```bash
# Terminal 3: Backend ngrok
ngrok http 8080
# Copy URL: https://YOUR-BACKEND-URL.ngrok-free.dev

# Terminal 4: Frontend ngrok
ngrok http 5173
# Copy URL: https://YOUR-FRONTEND-URL.ngrok-free.dev
```

### Update Frontend for ngrok

Edit `frontend/.env.local`:

```bash
VITE_API_URL=https://YOUR-BACKEND-URL.ngrok-free.dev
VITE_SOCKET_URL=https://YOUR-BACKEND-URL.ngrok-free.dev
```

Restart frontend:

```bash
npm run dev
```

### Share with Friend

```
Send frontend URL: https://YOUR-FRONTEND-URL.ngrok-free.dev

Friend can now:
✅ Sign up
✅ Login
✅ Play quizzes together
```

---

## 🎯 Summary

**Root Causes Fixed:**

1. ✅ Port mismatch (5000 vs 8080)
2. ✅ CORS blocking all ngrok/external requests
3. ✅ Frontend env variables pointing to wrong port

**Verify:**

1. Backend on port 8080 ✅
2. Frontend on port 5173 ✅
3. MongoDB connected ✅
4. CORS allowing requests ✅
5. Env variables correct ✅

**Test:**

1. Open localhost:5173
2. Try signing up
3. Try logging in
4. Check socket connection

If all pass → Ready to deploy! 🎉

---

## 💡 Pro Tip

Save this for future debugging:

```bash
# Quick check everything is running:

# Check backend listening on 8080
netstat -ano | findstr :8080

# Check frontend listening on 5173
netstat -ano | findstr :5173

# Check MongoDB connection in backend logs
# Should see: "Connected to MongoDB successfully!"
```

Reach out if you hit any issues! 💪
