# Local Login Fix (No ngrok)

Simple troubleshooting to get login working on your computer.

---

## 🚀 Start Fresh

### Close Everything

Kill all running processes:

```bash
Ctrl+C in all terminals
```

### Clear Everything (Optional but Recommended)

```bash
# Clear browser cache/storage
F12 → Application → Clear Site Data

# OR just open new Incognito window
Ctrl+Shift+N
```

---

## ✅ 3 Step Start

### Step 1: Start Backend (Terminal 1)

```bash
cd c:\quiz-arena\backend
npm start
```

**SUCCESS looks like:**

```
✅ Connected to MongoDB successfully!
✅ Server running on http://localhost:8080
```

**ERROR looks like:**

```
❌ MongoDB connection failed!
⚠️ You need to whitelist your IP in MongoDB Atlas
```

If you see the ERROR, do this:

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click your cluster
3. Security → Network Access
4. Click "Add IP Address"
5. Select "Allow from anywhere (0.0.0.0/0)"
6. Wait 1 minute, then try `npm start` again

### Step 2: Start Frontend (Terminal 2)

```bash
cd c:\quiz-arena\frontend
npm run dev
```

**SUCCESS looks like:**

```
VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

### Step 3: Open Browser

```
Go to: http://localhost:5173
```

---

## 🧪 Test Login

### Test 1: Sign Up

1. Click "Sign up"
2. Enter:
   - Full Name: Test User
   - Username: testuser
   - Email: test@gmail.com
   - Password: test1234
3. Click "Sign up"

**Expected:** ✅ Account created, logged in automatically

### Test 2: Logout & Login

1. Click profile menu (top right)
2. Click "Logout"
3. Email: test@gmail.com
4. Password: test1234
5. Click "Sign in"

**Expected:** ✅ Logged in successfully

---

## 🆘 If Login Fails

### Step A: Check Backend Terminal

Look at the Terminal 1 where backend is running.

**Look for this on every request:**

```
POST /auth/register
POST /auth/login
```

If you DON'T see these requests when you try to login:

- Frontend might not be calling backend
- Check browser console: F12 → Console
- Look for red errors

### Step B: Check Browser Console

When you try to login:

1. Press **F12**
2. Go to **Console** tab
3. Look for red error messages

**Common errors:**

#### Error: "Cannot POST /api/auth/register"

- Backend not running
- Backend not on port 8080
- Try: `npm start` in backend terminal

#### Error: "CORS error" or "No 'Access-Control-Allow-Origin' header"

- Kill backend (Ctrl+C)
- Kill frontend (Ctrl+C)
- Restart both

#### Error: "Failed to fetch" or timeout

- Check MongoDB connection in backend terminal
- Should show: "✅ Connected to MongoDB successfully!"
- If not, whitelist your IP (see Step 1)

### Step C: Check Network Tab

1. Press **F12**
2. Go to **Network** tab
3. Try signing up
4. Look for **POST request** to `/api/auth/register`
5. Check the response:
   - ✅ Status 201 = Success
   - ❌ Status 404 = Backend endpoint missing
   - ❌ CORS error = Backend CORS issue

### Step D: Restart Everything

If still stuck:

```bash
# Kill all terminals
Ctrl+C

# Terminal 1
cd backend
npm start

# Terminal 2
cd frontend
npm run dev

# Browser
Reload: F5 or Ctrl+R
Open Incognito: Ctrl+Shift+N
Go to: http://localhost:5173
Try login again
```

---

## 📋 Checklist Before Testing

- [ ] Backend terminal shows: "✅ Connected to MongoDB successfully!"
- [ ] Backend terminal shows: "✅ Server running on http://localhost:8080"
- [ ] Frontend terminal shows: "Local: http://localhost:5173"
- [ ] Browser opened to: http://localhost:5173
- [ ] No errors in browser console (F12)

---

## 💡 Quick Fixes

### "Port 8080 already in use"

```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill it (replace PID with the number from above)
taskkill /PID <PID> /F

# Then restart backend
npm start
```

### "MongoDB connection timeout"

```bash
MongoDB Atlas Dashboard:
1. Click Cluster
2. Security → Network Access
3. Add IP Address
4. Allow from anywhere (0.0.0.0/0)
5. Wait 1 minute
6. npm start
```

### "Module not found" error

```bash
# Reinstall dependencies
cd backend
rm -r node_modules
npm install
npm start

cd frontend
rm -r node_modules
npm install
npm run dev
```

---

## ✨ Once Login Works

You're done! Now you can:

- ✅ Sign up
- ✅ Login
- ✅ Play quizzes
- ✅ Test all features locally

Later, when ready to share with friends:

- See deployment guides for proper hosting
- See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel + Railway setup

---

## 📞 Key Commands

```bash
# Start backend (Terminal 1)
cd c:\quiz-arena\backend
npm start

# Start frontend (Terminal 2)
cd c:\quiz-arena\frontend
npm run dev

# Clear all node modules if issues
rm -r node_modules
npm install

# Check if port is free
netstat -ano | findstr :8080
```

---

## 🎯 Next Steps

Once login works:

1. Test creating quizzes
2. Test multiplayer battles
3. Test notifications (bell icon)
4. Explore all pages
5. Report any bugs

That's it! Enjoy your Quiz Arena! 🎉
