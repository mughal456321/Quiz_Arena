# DNS & Domain Configuration Guide (FREE)

Complete reference for setting up your free custom domain.

---

## 🌐 Domain Options (FREE)

### Option 1: No Custom Domain (EASIEST)

- Frontend: `quiz-arena.vercel.app` ← Use as-is, completely free
- Backend: `quiz-arena-prod.up.railway.app` ← Use as-is, completely free
- **Best for:** Quick testing, hobby projects
- **Setup time:** 2 minutes (just use default URLs)
- **Cost:** $0

### Option 2: Free .tk/.ml/.ga/.cf Domain (RECOMMENDED)

- Register free at **Freenom.com**
- Custom domain: `quizarena.tk`
- Point to Vercel & Railway
- **Best for:** Portfolio, demo, learning
- **Setup time:** 30-45 minutes
- **Cost:** $0 (domain) + $0 (hosting)

### Option 3: Paid Domain + Free Hosting

- Buy domain at **Namecheap** (~$1-15/year)
- Use free Vercel + Railway
- **Best for:** Professional projects, real products
- **Setup time:** 30 minutes
- **Cost:** $1-15/year for domain only, hosting is free

---

## 📋 Step-by-Step: Setup Free Domain

### Step 1: Register FREE Domain (Freenom) - 10 min

#### 1.1 Go to Freenom

```
Website: freenom.com
No account? Click "Register a new domain"
```

#### 1.2 Search for Your Domain

```
Search box: Enter "quizarena" (or your name)
```

#### 1.3 Choose Extension

Available FREE extensions:

- `.tk` ← Most stable, recommended
- `.ml` ← Works, but less stable
- `.ga` ← Works, but less stable
- `.cf` ← Works, but less stable

Click "Get it now" next to `.tk`

#### 1.4 Set Duration

**IMPORTANT:** Change period to **12 months** (free)

- If you see "3 months", click dropdown and select "12 months"
- Submit

#### 1.5 Create Account

```
Email: Your email
Password: Create password
Verify email in inbox
```

#### 1.6 Confirm Domain

```
Freenom dashboard → My Domains
Should show: quizarena.tk (Active)
```

#### 1.7 Enable Auto-Renewal (IMPORTANT!)

```
My Domains → quizarena.tk → Management
Set: Auto Renew = ON
This prevents domain expiring
```

---

### Step 2: Setup Vercel (Frontend) - 5 min

#### 2.1 Go to Vercel Dashboard

```
Dashboard → Your Project (quiz-arena)
```

#### 2.2 Add Custom Domain

```
Settings → Domains
Input: quizarena.tk
Click "Add"
```

#### 2.3 Get Nameservers from Vercel

Vercel shows your nameservers:

```
ns1.vercel-dns.com
ns2.vercel-dns.com
ns3.vercel-dns.com
ns4.vercel-dns.com
```

**COPY THESE** - you'll need them next

---

### Step 3: Update Freenom DNS - 5 min

#### 3.1 Go to Freenom Dashboard

```
freenom.com → Logged in
My Domains → quizarena.tk
```

#### 3.2 Manage Domain

```
Click "Manage Domain"
```

#### 3.3 Update Nameservers

```
Tab: Management Tools → Nameservers
Select: "Use custom nameservers"
```

#### 3.4 Enter Vercel Nameservers

```
Nameserver 1: ns1.vercel-dns.com
Nameserver 2: ns2.vercel-dns.com
Nameserver 3: ns3.vercel-dns.com
Nameserver 4: ns4.vercel-dns.com
```

#### 3.5 Save

```
Click "Change Nameservers"
Wait for confirmation
```

**⏳ Wait 24-48 hours for DNS propagation**

---

### Step 4: Setup Railway (Backend API) - 10 min

#### 4.1 Create Subdomain for API

Goal: Make API accessible at `api.quizarena.tk`

#### 4.2 Go to Railway Dashboard

```
Your Project
Tab: Settings
Section: "Custom Domain"
```

#### 4.3 Add Custom Domain

```
Input: api.quizarena.tk
Click "Add"
```

#### 4.4 Railway Shows CNAME Target

Railway displays something like:

```
Target: railway-abc123.up.railway.app
Type: CNAME
```

**COPY THE TARGET VALUE**

#### 4.5 Return to Freenom DNS Management

```
freenom.com → My Domains
quizarena.tk → Management Tools → Manage Freenom DNS
```

#### 4.6 Add CNAME Record

```
Type: CNAME
Name: api
Target: [paste Railway target from step 4.4]
TTL: 3600 (default)
Click "Save Changes"
```

**⏳ Wait 24-48 hours for DNS to propagate**

---

### Step 5: Update Frontend Environment Variables - 2 min

Once DNS propagates (24-48 hours), update Vercel:

#### 5.1 Go to Vercel Dashboard

```
Your Project → Settings → Environment Variables
```

#### 5.2 Update API URLs

Edit/create these variables:

```
VITE_API_URL: https://api.quizarena.tk/api
VITE_SOCKET_URL: https://api.quizarena.tk
```

#### 5.3 Redeploy

```
Deployments → Latest Deploy
Click "Redeploy" button (no code changes needed)
```

---

## ✅ Verification Checklist

After 24-48 hours, verify:

### Check 1: DNS Propagation

```bash
# Windows PowerShell
nslookup quizarena.tk
# Should show Vercel nameservers

nslookup api.quizarena.tk
# Should show Railway CNAME
```

### Check 2: Frontend Works

```
Browser: https://quizarena.tk
Should load your Quiz Arena app
No security warnings
```

### Check 3: Backend APIs Work

```
Browser: https://api.quizarena.tk/health
Or:      https://api.quizarena.tk/api/users
Should return JSON, not 404
```

### Check 4: Real-Time Works

```
1. Open https://quizarena.tk
2. Sign up
3. Join a quiz battle
4. Socket connection should work (check Network tab in F12)
5. Notifications should appear
```

### Check 5: SSL/HTTPS Works

```
Browser URL bar should show: 🔒 https://quizarena.tk
Not: ⚠️ http://quizarena.tk
Not: 🔓 warnings about certificate
```

---

## ⚠️ DNS Troubleshooting

### Problem: "Domain not pointing to app" after 24 hours

**Solution 1: Check Nameservers**

```bash
nslookup -type=NS quizarena.tk
# Should show Vercel nameservers (ns1.vercel-dns.com, etc)
```

If not showing Vercel:

1. Go back to Freenom
2. Management Tools → Nameservers
3. Verify they're exactly:
   - ns1.vercel-dns.com
   - ns2.vercel-dns.com
   - ns3.vercel-dns.com
   - ns4.vercel-dns.com
4. Click "Change Nameservers" again
5. Wait another 24 hours

**Solution 2: Try Railway Nameservers (Alternative)**

```
Instead of Vercel nameservers, use Railway:
ns1.railway.app
ns2.railway.app
ns3.railway.app
ns4.railway.app
```

Then add CNAME in Railway DNS for api subdomain.

### Problem: API subdomain not working

**Solution:**

```bash
nslookup api.quizarena.tk
# Should show Railway CNAME: railway-xxx.up.railway.app
```

If not:

1. Go to Freenom → Manage Freenom DNS
2. Verify CNAME record exists for "api"
3. Wait another 24 hours (DNS is slow!)

### Problem: SSL Certificate Not Generated

After DNS is live:

1. Vercel: Settings → Domains → quizarena.tk
   - Should show: "Valid Configuration" ✅
   - If not, wait 24 more hours
2. Railway: Settings → Custom Domain → api.quizarena.tk
   - Should show: Certificate valid ✅
   - If not, wait 24 more hours

---

## 🔐 Security Notes

### SSL/HTTPS (Automatic & FREE)

```
✅ Vercel auto-generates Let's Encrypt certificate
✅ Railway auto-generates Let's Encrypt certificate
✅ Certificates auto-renew
✅ You don't need to do anything
✅ All traffic is encrypted 🔒
```

### No Manual SSL Setup Needed

- Old Heroku required manual setup
- Vercel & Railway handle it automatically
- Just add domain and wait 24 hours

---

## 📊 Comparison: Domain Options

| Option           | Cost   | Setup Time | Domain             | Stability |
| ---------------- | ------ | ---------- | ------------------ | --------- |
| No Custom Domain | $0     | 2 min      | `*.vercel.app`     | 100% ✅   |
| Free .tk         | $0     | 45 min     | `name.tk`          | 95% 🟡    |
| Paid Generic     | $10/yr | 30 min     | `.com`, `.io`, etc | 100% ✅   |

---

## 🎯 Recommended Setup

For FREE with best experience:

### Option A: Quick & Easy (Skip Custom Domain)

```
Frontend: https://quiz-arena.vercel.app ← Just use this
Backend: https://quiz-arena.up.railway.app ← Just use this
Cost: $0
Time: 5 minutes to setup
```

### Option B: professional Looking (Add Free Domain)

```
Frontend: https://quizarena.tk (via Freenom)
Backend: https://api.quizarena.tk (via Freenom)
Cost: $0
Time: 45 minutes to setup
Note: Wait 24-48 hours for DNS
```

### Option C: Professional (Paid Domain)

```
Buy domain at Namecheap ($0.88 first year)
Point to Vercel & Railway (free)
Cost: $1-15/year
Time: 45 minutes
Result: Professional domain
```

---

## 📞 Support

If DNS is still not working after 48 hours:

1. **Check Vercel Status:**

   ```
   Vercel Dashboard → Settings → Domains
   Should show: "Valid Configuration"
   ```

2. **Check Railway Status:**

   ```
   Railway Dashboard → Settings → Custom Domain
   Should show: Certificate deployed
   ```

3. **Run DNS Diagnostics:**

   ```bash
   # Windows
   ipconfig /flushdns
   nslookup quizarena.tk
   nslookup api.quizarena.tk

   # Check if resolves to Vercel/Railway IPs
   ```

4. **Clear Browser Cache:**

   ```
   F12 → Application → Clear Site Data
   Or use Ctrl+Shift+Delete
   ```

5. **Try Incognito Window:**
   ```
   Ctrl+Shift+N
   Go to https://quizarena.tk
   ```

---

## ✨ Final Result

After everything is set up:

```
📱 Frontend: https://quizarena.tk
🔗 Backend API: https://api.quizarena.tk/api
🔒 SSL: Automatic, free, auto-renewing
📊 Hosting: Free Vercel + Railway
💾 Database: Free MongoDB Atlas
🌍 Accessible worldwide
⚡ Fast CDN on Vercel
📈 Scalable to millions of users

Total Cost: $0/month
```

🎉 **You now have a professional, production-ready app!**
