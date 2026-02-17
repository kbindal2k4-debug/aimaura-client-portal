# Deploy to Vercel - Quick Start (15 Minutes)

## What You'll Have
- ✅ Client portal live at `https://clients.aimaura.com` (or Vercel URL)
- ✅ Clients can login and submit tasks
- ✅ Real-time task tracking
- ✅ Integrated with WordPress.com

## Timeline
- **5 min:** Push code to GitHub
- **3 min:** Deploy to Vercel
- **5 min:** Set up database
- **2 min:** Link from WordPress

---

## STEP 1: Push Code to GitHub (5 min)

### Option A: Using v0 (Easiest)
1. Click **GitHub icon** in v0 sidebar
2. Select "Connect GitHub"
3. Create new repository: `aimaura-client-portal`
4. Click "Push changes"
5. Done! GitHub now has your code

### Option B: Using Command Line
```bash
cd /your/project/folder
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/aimaura-client-portal.git
git branch -M main
git push -u origin main
```

---

## STEP 2: Deploy to Vercel (3 min)

### 2.1 Sign up for Vercel
- Go to https://vercel.com
- Click "Sign Up"
- Choose "Continue with GitHub"
- Authorize access

### 2.2 Import Project
1. After signup, click "Add New" → "Project"
2. Find and select `aimaura-client-portal`
3. Click "Import"

### 2.3 Add Environment Variables
Vercel will ask for environment variables. Paste these exactly:

**Variable 1:**
```
Name: NEXT_PUBLIC_SUPABASE_URL
Value: https://ozarbhakldozgvrzzkcd.supabase.co
```

**Variable 2:**
```
Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: sb_publishable_ChXCCQZ-oOZdLutkE4fOTw_Deljyc8H
```

### 2.4 Deploy
- Click "Deploy"
- Wait 2-3 minutes
- You'll see a URL: `https://aimaura-client-portal.vercel.app`
- **Copy this URL** - you'll need it next

---

## STEP 3: Set Up Database (5 min)

### 3.1 Go to Supabase
- Visit https://supabase.com
- Sign in to your account
- Open project `ozarbhakldozgvrzzkcd`

### 3.2 Create Database Tables
1. Click "SQL Editor"
2. Click "New Query"
3. Copy-paste the entire contents of: **scripts/01-create-tables.sql** (from your project)
4. Click "Run"

### 3.3 Verify
- Go to "Table Editor"
- You should see:
  - `profiles` table
  - `tasks` table

If you see errors about tables existing, that's fine - they're already there.

---

## STEP 4: Test Portal (2 min)

### 4.1 Test Login
1. Go to your Vercel URL: `https://aimaura-client-portal.vercel.app`
2. Click "Sign Up"
3. Enter test email and password
4. Click "Sign Up"
5. Check your email for confirmation link
6. Click the link
7. Login with those credentials

### 4.2 Test Task Submission
1. After login, you should see dashboard
2. Click "Submit New Task"
3. Fill in sample info
4. Click "Submit"
5. Task should appear in "My Tasks" list

---

## STEP 5: Link from WordPress (2 min)

### 5.1 Log in to WordPress.com
- Visit your WordPress dashboard
- Go to Pages → Home (or create new page)

### 5.2 Add Button
1. Click Edit
2. Add a new block → Search "Button"
3. Button text: `Client Portal Login`
4. Button URL: `https://aimaura-client-portal.vercel.app` (your Vercel URL)
5. Save and publish

### 5.3 Test
- Visit your WordPress site
- Click the button
- Should open the portal

---

## THAT'S IT! 🚀

Your client portal is now:
- ✅ Live at Vercel
- ✅ Connected to Supabase
- ✅ Linked from WordPress

## What's Next?

### Tell Your Clients
Send them this message:
```
Your client portal is now live!
Login here: [YOUR-VERCEL-URL]

You can submit your Reddit marketing campaigns and track progress in real-time.
```

### Optional Customization
- Add custom domain: `clients.aimaura.com` (see VERCEL_DEPLOYMENT_GUIDE.md)
- Add portal page to WordPress menu
- Customize button colors to match brand

### Monitoring
- Check Vercel dashboard for errors
- Check Supabase for submitted tasks
- Monitor usage in first week

---

## Troubleshooting

### "Page not found" error
- **Fix:** Check Vercel URL is correct
- Dashboard → Deployments → check latest deployment succeeded

### Email confirmation not arriving
- **Check:** Spam folder
- **Check:** Supabase SMTP settings (go to Supabase → Auth)

### Can't login after signup
- **Fix:** Database tables not created
- Go to Supabase → SQL Editor
- Run the migration script again

### Environment variables not working
- **Fix:** Vercel needs to know about them
- Dashboard → Settings → Environment Variables
- Verify both variables are there
- Click "Redeploy"

---

## Support Resources

- **Vercel Dashboard:** https://vercel.com/dashboard
- **Supabase Dashboard:** https://supabase.com/dashboard
- **Full Guide:** See VERCEL_DEPLOYMENT_GUIDE.md
- **Database Setup:** See SETUP_CLIENT_PORTAL.md

---

**Questions? Check the documentation files in your project folder:**
- `VERCEL_DEPLOYMENT_GUIDE.md` - Detailed deployment steps
- `WORDPRESS_INTEGRATION_GUIDE.md` - WordPress linking options
- `SETUP_CLIENT_PORTAL.md` - Database setup troubleshooting
- `USER_FLOWS.md` - How clients use the portal

**You're live! Let clients know about the portal.** 🎉
