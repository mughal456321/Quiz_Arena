# Using ngrok for Local Development & Testing

Guide to tunneling your local app through ngrok for testing.

---

## ✅ Fixed Issue

Updated `vite.config.js` to allow ngrok domains:

```js
allowedHosts: [
  "localhost",
  "127.0.0.1",
  ".ngrok-free.dev", // Allow all ngrok subdomains
  ".ngrok.io", // Allow older ngrok domains
];
```

Now your vite dev server won't block ngrok connections.

---

## 🚀 How to Use ngrok

### What is ngrok?

- Creates public tunnel to your local server
- Access your app from anywhere without deploying
- Useful for testing, demos, webhooks, mobile testing
- Free tier: 1 tunnel at a time, 2 hours per session

---

## 📋 Setup ngrok (One-Time)

### 1. Download ngrok

```bash
# Windows: Download from https://ngrok.com/download
# Or use chocolatey: choco install ngrok
# Or use Windows Package Manager: winget install ngrok.ngrok
```

### 2. Create Account

1. Go to [ngrok.com](https://ngrok.com)
2. Sign up (free account)
3. Copy your **Authtoken**

### 3. Add Authtoken to ngrok

```bash
ngrok config add-authtoken YOUR_TOKEN_HERE
```

---

## 🔌 Running App + ngrok

### Terminal 1: Start Backend

```bash
cd backend
npm start
# Should show: "Server running on port 8080"
```

### Terminal 2: Start Frontend Dev Server

```bash
cd frontend
npm run dev
# Should show: "Local: http://localhost:5173"
```

### Terminal 3: Start ngrok Tunnel (for Frontend)

```bash
ngrok http 5173
# Shows:
# Forwarding: https://eun-leptodactylous-flippantly.ngrok-free.dev → http://localhost:5173
# Copy the HTTPS URL
```

### Terminal 4: Start ngrok Tunnel (for Backend) - Optional

```bash
# In another ngrok window (or use ngrok pro)
ngrok http 8080
# Copy the HTTPS URL
```

---

## 🔗 Access Your App

### Using Frontend ngrok URL

```
https://eun-leptodactylous-flippantly.ngrok-free.dev
```

This will now load your app!

### With Backend on Different ngrok Tunnel

If your backend is on a different ngrok URL:

1. Install ngrok Plus (~$5/month) for multiple tunnels, OR
2. Use ngrok 3 which allows multiple tunnels on free tier

**Alternative: Point both through one ngrok URL**

```bash
# Use frontend ngrok URL and point it to the backend tunnel
# The proxy will handle routing to your backend at localhost:8080
```

---

## 🎯 Complete Workflow

### Step 1: Prepare Environment

```bash
cd backend
# Make sure .env has:
# NODE_ENV=development
# PORT=8080
# MONGODB_URI=<your local or atlas URI>
```

### Step 2: Start Services (3 terminals)

**Terminal 1:**

```bash
cd backend
npm start
```

**Terminal 2:**

```bash
cd frontend
npm run dev
```

**Terminal 3:**

```bash
ngrok http 5173
# Note the URL: https://eun-leptodactylous-flippantly.ngrok-free.dev
```

### Step 3: Test on Mobile/Other Device

1. Open ngrok URL on phone browser
2. Should load your Quiz Arena app
3. Try signing up, creating quiz, etc.

---

## ⚙️ Advanced: Frontend + Backend Both on ngrok

### Option 1: Use ngrok Pro (Simple)

```bash
# Requires ngrok Pro (~$10/month)
ngrok http 5173
ngrok http 8080
# You now have 2 separate tunnels
```

### Option 2: Create ngrok Config File

Create `~/.ngrok2/ngrok.yml`:

```yaml
authtoken: YOUR_TOKEN
tunnels:
  frontend:
    proto: http
    addr: 5173
  backend:
    proto: http
    addr: 8080
```

Run all tunnels:

```bash
ngrok start --all
```

You'll get:

- Frontend: `https://...ngrok.dev`
- Backend: `https://...ngrok.io`

### Option 3: Port Forwarding on Same Tunnel

Use your frontend ngrok tunnel for both, with proxy:

- Frontend handles requests to `/api/*` via proxy (already in vite.config.js)
- Backend runs locally on port 8080
- Frontend proxy forwards API calls to localhost:8080

This works because vite proxy only applies in dev mode, and ngrok allows the frontend to proxy requests.

---

## 🧪 Testing Checklist

- [ ] Backend runs without errors
- [ ] Frontend loads via ngrok URL
- [ ] No "Blocked request" error
- [ ] No console errors (F12)
- [ ] Can sign up
- [ ] Can create account in database
- [ ] Can login
- [ ] Can start quiz
- [ ] Notifications work (bell icon populates)
- [ ] Socket.io connections work
- [ ] Works on mobile via same ngrok URL

---

## 🚨 Common Issues

### "Blocked request" Error

**Fix:** Already done in vite.config.js - restart `npm run dev`

### Backend API returns 404

**Check:**

1. Backend running on port 8080? (`npm start`)
2. Check vite proxy settings in vite.config.js
3. Check CORS settings in backend `socket/index.js`

### Socket connection fails

**Check:**

1. Both ngrok tunnels running
2. Frontend env variables correct
3. Backend socket.io configured for CORS

### ngrok keeps disconnecting

**Free tier limits:**

- 2 hour sessions max
- 1 tunnel at a time (use pro for multiple)
- Auto-disconnects after inactivity

**Solution:** Upgrade to ngrok Pro or restart session

### "authtoken not set"

```bash
# Get authtoken from ngrok dashboard
ngrok config add-authtoken YOUR_TOKEN
```

---

## 📱 Testing on Mobile

### Same WiFi Network

1. Get your computer IP: `ipconfig` (Windows)
2. Access via: `http://YOUR_IP:5173`
3. Or use ngrok URL: `https://eun-leptodactylous-flippantly.ngrok-free.dev`

### Different Network

- ngrok URL works from anywhere
- Share URL: `https://eun-leptodactylous-flippantly.ngrok-free.dev`
- Works on LTE, different WiFi, etc.

### Test with Friends

```
Share ngrok URL: https://eun-leptodactylous-flippantly.ngrok-free.dev
Friends can:
- Sign up
- Play quiz battles
- Test multiplayer features
- Try on their devices
```

---

## 💾 Persistent ngrok URLs (Pro Feature)

**ngrok Plus:** Static domains (stays same URL)

```
Instead of: https://random-random.ngrok.dev
Get: https://my-quiz-app.ngrok.dev (permanent)
```

Useful for:

- Long-term testing
- Sharing one URL with team
- Webhooks (consistent URL)

Cost: ~$10/month

---

## 🎯 When to Use ngrok

### Good For:

- Testing on mobile/different networks ✅
- Quick demos to teammates ✅
- Testing webhooks ✅
- External API callbacks ✅
- Testing before production deploy ✅

### Not For:

- Production apps (ngrok URL changes every session)
- Long-term hosting (better to use Railway/Vercel)
- High traffic (free tier has limits)

---

## 🔐 Security Notes

### ngrok URLs are public!

```
⚠️ Anyone with URL can access your app
✅ ngrok has no built-in auth, use app auth layer
✅ Quiz Arena requires login - data is protected
```

### For Production

- Use Vercel + Railway (see [DEPLOYMENT.md](DEPLOYMENT.md))
- Not ngrok (temporary, can expire)

---

## 📚 ngrok Resources

- [ngrok Docs](https://ngrok.com/docs)
- [ngrok CLI Reference](https://ngrok.com/docs/ngrok-agent/)
- [ngrok Config File](https://ngrok.com/docs/agent/config/)

---

## ✨ Summary

1. ✅ Updated vite.config.js to allow ngrok domains
2. Run 3 terminals: backend, frontend, ngrok
3. Access via ngrok HTTPS URL
4. Works on any device on any network
5. Great for testing before real deployment

Now your `https://eun-leptodactylous-flippantly.ngrok-free.dev` should work! 🎉

If you get a new ngrok URL next session, just:

```bash
# Restart ngrok
ngrok http 5173
# Copy new URL
# Access it in browser
```

(No code changes needed, vite.config.js allows all `.ngrok-free.dev` domains)
