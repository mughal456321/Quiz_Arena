# Quiz Arena - Deployment Guide (Free Tier)

## Platform Overview

- **Frontend:** Vercel (Completely Free)
- **Backend:** Railway (Free tier w/ limitations)
- **Database:** MongoDB Atlas (Free tier)

---

## Phase 1: Database Setup (Already Done?)

### Check MongoDB Atlas

1. Go to [mongodb.com/cloud](https://www.mongodb.com/cloud)
2. Create cluster if you haven't already (free tier = 512MB)
3. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/quiz-arena?retryWrites=true&w=majority`
4. **Keep this safe** - you'll need it for backend

---

## Phase 2: Backend Deployment on Railway

### 2.1 Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub (recommended)
3. Create new project

### 2.2 Deploy Backend

1. Click **"Deploy from GitHub Repo"**
2. Connect your GitHub account
3. Select the **quiz-arena** repository
4. Railway will auto-detect `backend/package.json`
5. In **Variables**, add environment variables:
   ```
   NODE_ENV=production
   PORT=8080
   MONGODB_URI=<your MongoDB connection string>
   JWT_SECRET=<generate random string: use https://generate-secret.now.sh/>
   FRONTEND_URL=<will update after Vercel deployment>
   ```
6. Click **Deploy**
7. Wait for build to complete (2-5 minutes)
8. Copy your railway URL: `https://your-app-name.up.railway.app`

---

## Phase 3: Frontend Deployment on Vercel

### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click **"New Project"**

### 3.2 Import GitHub Repository

1. Search for **quiz-arena**
2. Click **Import**

### 3.3 Configure Build Settings

- **Framework Preset:** Vite
- **Build Command:** `cd frontend && npm install && npm run build`
- **Output Directory:** `frontend/dist`
- **Install Command:** (leave blank)

### 3.4 Environment Variables (Add These)

Click **"Environment Variables"** and add:

```
VITE_API_URL=https://your-railway-url.up.railway.app/api
VITE_SOCKET_URL=https://your-railway-url.up.railway.app
```

Replace `your-railway-url` with the URL from Railway step 8.

### 3.5 Deploy

1. Click **Deploy**
2. Wait for build (2-3 minutes)
3. Get your Vercel URL: `https://quiz-arena.vercel.app`

---

## Phase 4: Final Configuration

### 4.1 Update Backend Env Variable

Go back to Railway dashboard:

1. Select your project
2. Edit **FRONTEND_URL** variable
3. Set to: `https://quiz-arena.vercel.app`
4. Redeploy (click the deploy button)

### 4.2 Test Connection

Open your Vercel URL and try:

- Creating an account
- Starting a quiz
- Checking real-time notifications (socket connection)

---

## Troubleshooting

### Frontend builds but shows blank page

- Check browser console (F12)
- Verify `VITE_API_URL` and `VITE_SOCKET_URL` in Vercel dashboard
- Rebuild on Vercel (no code change needed)

### Backend API fails (404 errors)

- Check Railway logs in dashboard
- Verify `MONGODB_URI` is correct
- Check `NODE_ENV=production` is set
- Confirm `FRONTEND_URL` matches your Vercel domain

### Socket.io connection fails

- Ensure both URLs (VITE_API_URL and VITE_SOCKET_URL) point to same Railway backend
- Check CORS settings in `socket/index.js` allowsOrigins for your Vercel domain

### Railway free tier limitations

- 750 compute hours/month (~1 app running 24/7)
- Hibernates if no traffic for 30 mins
- Good enough for testing/demo, but production traffic may cause issues

---

---

## Phase 5: Adding a FREE Custom Domain (Optional)

### Option A: Use Default Free Subdomains (Easiest - Takes 2 minutes)

**Frontend URL:** `https://quiz-arena.vercel.app` (Already Free!)
**Backend URL:** Your Railway Default URL (Free!)

This is completely free and professional enough. Skip to "Testing" if you want to stop here.

---

### Option B: Add a FREE Custom Domain (Freenom)

If you want a custom domain like `quizarena.tk` for free:

#### 5.1 Get Free Domain from Freenom

1. Go to [freenom.com](https://www.freenom.com)
2. In search box, enter your desired name: `quizarena`
3. Check availability for free extensions (.tk, .ml, .ga, .cf)
4. Choose one (e.g., `.tk` is most stable)
5. Click **"Get it now"** → **"Continue"**
6. **Important:** Change period to **12 months** (free)
7. Click **"Continue to Checkout"**
8. Create account or login
9. Complete registration (no payment needed)
10. Confirm email verification
11. You now own the domain!

#### 5.2 Point Frontend Domain to Vercel

1. Go to **Vercel Dashboard** → Your Project
2. Click **Settings** → **Domains**
3. Add custom domain: `quizarena.tk`
4. Vercel will show DNS records to add
5. **Copy the CNAME record** (looks like: `quizarena.tk CNAME cname.vercel-dns.com`)

#### 5.3 Update Freenom DNS Settings

1. Go back to **freenom.com** → **My Domains**
2. Click your domain → **Manage Domain**
3. Click **Management Tools** → **Nameservers**
4. Select **Use custom nameservers**
5. Add Vercel's nameservers (Vercel dashboard will show them):
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```
6. Save - **Wait 24-48 hours for DNS propagation**

#### 5.4 Point Backend Domain to Railway (Optional)

If you want a custom domain for backend (e.g., `api.quizarena.tk`):

1. Go to **Railway Dashboard** → Your Project
2. Click **Settings** → **Custom Domain**
3. Enter: `api.quizarena.tk`
4. Railway shows CNAME: `<railway-id>.up.railway.app`
5. Go to **Freenom** → **Manage Domain** → **Manage Freenom DNS**
6. Add CNAME record:
   ```
   Name: api
   Type: CNAME
   Target: <your-railway-id>.up.railway.app
   ```
7. Save and wait 24-48 hours

#### 5.5 Update Frontend Environment Variables

Once domain is live (24-48 hours later), update Vercel:

1. **Vercel Dashboard** → **Settings** → **Environment Variables**
2. Update:
   ```
   VITE_API_URL=https://api.quizarena.tk/api
   VITE_SOCKET_URL=https://api.quizarena.tk
   ```
3. Trigger redeploy (change doesn't need code change, just click redeploy)

---

## Phase 6: SSL/HTTPS Setup

### Vercel (Automatic - Already Done ✅)

- Vercel auto-enables HTTPS for all domains
- Gets free SSL from Let's Encrypt
- Certificate auto-renews
- No action needed!

### Railway (Automatic - Already Done ✅)

- Railway auto-enables HTTPS
- Uses free SSL certificates
- No action needed!

### Freenom Domain (Automatic on Vercel/Railway)

- When you add domain to Vercel/Railway
- Auto SSL certificate is generated in ~24 hours
- Shows as `https://quizarena.tk` (padlock icon)
- No extra action needed!

---

## Phase 7: Testing Your Deployment

### Test 1: Check Domains Are Live

```
Frontend:  https://quiz-arena.vercel.app
Backend:   https://your-railway-id.up.railway.app
(Or custom domains if configured)
```

### Test 2: Check Frontend Loads

1. Open your frontend URL
2. Should see login page
3. Open browser DevTools (F12) → Console
4. Should be NO errors
5. Check Network tab - `VITE_API_URL` calls successful

### Test 3: Check Backend API

1. Open `https://your-backend-url/api/health` (if you have this endpoint)
2. Or try logging in - should make API call
3. Check browser Network tab - API returns `200 OK`

### Test 4: Check Real-Time Features

1. Sign up for account
2. Create or join a quiz battle
3. Notifications should work (bell icon updates)
4. Socket connection should show blue/online status
5. Real-time quiz updates should work

### Test 5: Check Mobile Responsive

1. Open on phone
2. All features should work
3. No console errors

---

## Next Steps (After Deployment Working)

1. **Monitor Performance:** Vercel Analytics (free in dashboard)
2. **Set up Alerts:** Railway alerts for downtime
3. **Backup Database:** MongoDB Atlas automated backups (free)
4. **Custom Email Domain:** Forward emails to your Freenom domain (advanced)
5. **Upgrade if Needed:**
   - Railway: $5/month for reliable backend
   - Vercel: Free tier is unlimited for frontend

---

## Quick Reference Checklist

- [ ] MongoDB Atlas cluster created + connection string saved
- [ ] Railway account created + backend deployed
- [ ] Railway URL copied
- [ ] Vercel account created + frontend imported
- [ ] Vercel environment variables set (both URLs)
- [ ] Frontend deployed successfully
- [ ] Backend FRONTEND_URL updated to Vercel URL
- [ ] Test: Sign up and start a quiz
- [ ] Test: Check socket notifications working

---

## Support Commands

**Check Railway logs:**

```bash
railway logs
```

**Check Vercel build logs:**
Dashboard > Deployments > View Logs

**Test backend locally (before pushing):**

```bash
cd backend
npm install
node server.js
```
