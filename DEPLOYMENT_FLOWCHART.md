# Deployment Flowchart

## Overall Process

```
START
  │
  ├─ Step 1: Push to GitHub (5 min)
  │    ├─ Code pushed ✓
  │
  ├─ Step 2: Deploy to Vercel (3 min)
  │    ├─ Project imported ✓
  │    ├─ Env vars added ✓
  │    ├─ Deployed ✓
  │    └─ Live URL received (e.g., aimaura-client-portal.vercel.app)
  │
  ├─ Step 3: Set Up Database (5 min)
  │    ├─ SQL migration ran ✓
  │    ├─ Tables created ✓
  │
  ├─ Step 4: Test Portal (2 min)
  │    ├─ Sign up test account ✓
  │    ├─ Verify email ✓
  │    ├─ Log in ✓
  │    ├─ Submit test task ✓
  │
  ├─ Step 5: Link from WordPress (2 min)
  │    ├─ Add portal button/link ✓
  │    ├─ Test link ✓
  │
  └─ END: Portal Live! 🚀
     Clients can now use portal from WordPress site
```

---

## Decision Tree: Which Setup?

```
Do you want portal on WordPress.com?
│
├─ YES
│  │
│  └─ External deployment (recommended)
│     │
│     ├─ Use Vercel (FREE) ← Choose this
│     │  └─ Follow: DEPLOY_NOW.md
│     │
│     └─ Use other platform
│        ├─ AWS
│        ├─ DigitalOcean
│        └─ Heroku
│
└─ NO
   │
   └─ Migrate WordPress away from WordPress.com
      └─ More complex setup
```

---

## Step-by-Step Visual

### STEP 1: GitHub Setup
```
┌─────────────────┐
│   Your Code     │
│  (v0 project)   │
└────────┬────────┘
         │
         │ git push
         ↓
┌─────────────────────────────────────┐
│      GitHub Repository              │
│  aimaura-client-portal              │
│                                     │
│  ├─ app/                           │
│  ├─ components/                    │
│  ├─ lib/                           │
│  ├─ package.json                   │
│  └─ ... (all files)                │
└─────────────────────────────────────┘
```

### STEP 2: Vercel Deployment
```
┌─────────────────────────────────────┐
│      GitHub Repository              │
│  (with your code)                   │
└────────┬────────────────────────────┘
         │
         │ import project
         ↓
┌─────────────────────────────────────┐
│        Vercel Dashboard             │
│  "Add New" → "Project"              │
│  ├─ Select repository               │
│  ├─ Add env variables               │
│  └─ Click "Deploy"                  │
└────────┬────────────────────────────┘
         │
         │ automated build & deploy
         │ (2-3 minutes)
         ↓
┌─────────────────────────────────────┐
│    ✅ Live at Vercel                │
│  https://aimaura-client-portal      │
│          .vercel.app                │
└─────────────────────────────────────┘
```

### STEP 3: Database Setup
```
┌──────────────────────────────────────┐
│     Your Supabase Project            │
│   (ozarbhakldozgvrzzkcd)             │
└────────┬─────────────────────────────┘
         │
         │ SQL Editor → New Query
         │
         ├─ Run: scripts/01-create-tables.sql
         │
         ↓
     Creates:
     ├─ auth.users (Supabase managed)
     ├─ public.profiles table
     ├─ public.tasks table
     ├─ RLS policies (security)
     └─ Auth trigger
         
         ↓
┌──────────────────────────────────────┐
│ ✅ Database Ready                    │
│ - Profiles table with 2 columns      │
│ - Tasks table with 8 columns         │
│ - Security policies enabled          │
└──────────────────────────────────────┘
```

### STEP 4: Integration
```
┌──────────────────────────────────────┐
│      Vercel Portal                   │
│  ├─ Login page                       │
│  ├─ Dashboard                        │
│  └─ Task form                        │
└────────┬─────────────────────────────┘
         │
         │ API calls
         │ (authenticated)
         ↓
┌──────────────────────────────────────┐
│       Supabase                       │
│  ├─ Verify email                     │
│  ├─ Create user profile              │
│  ├─ Store submitted tasks            │
│  └─ Check permissions (RLS)          │
└──────────────────────────────────────┘
         ↓
┌──────────────────────────────────────┐
│ ✅ Data Flow Working                 │
│ - Users can signup                   │
│ - Users can login                    │
│ - Tasks stored in database           │
│ - Only see own data (RLS)            │
└──────────────────────────────────────┘
```

### STEP 5: WordPress Integration
```
┌──────────────────────────────────────┐
│      WordPress.com Site              │
│  (your main marketing site)          │
└────────┬─────────────────────────────┘
         │
         │ Add button:
         │ "Client Portal"
         │ URL: vercel-portal-url
         │
         ↓
    [Client Portal Button]
         │
         │ user clicks
         ↓
┌──────────────────────────────────────┐
│      Vercel Portal                   │
│  (https://clients.aimaura.com)       │
└──────────────────────────────────────┘
         │
         │ Login/Dashboard
         ↓
┌──────────────────────────────────────┐
│  ✅ Complete Flow                    │
│  - Link visible on WordPress         │
│  - Clients can access portal         │
│  - Submit and track tasks            │
└──────────────────────────────────────┘
```

---

## Detailed Deployment Timeline

```
TIME  | STEP                           | STATUS
------|--------------------------------|------------
00:00 | Start                          | ⏱️
------|--------------------------------|
00:05 | Push code to GitHub            | ✅ Complete
------|--------------------------------|
05:00 | Sign up for Vercel (if needed) | ⏱️ (optional)
------|--------------------------------|
05:05 | Import project to Vercel       | ⏱️
      | Select repo, add env vars      |
------|--------------------------------|
05:10 | Click "Deploy"                 | ⏱️
------|--------------------------------|
07:50 | Vercel finishes build          | ✅ Live!
      | URL ready                      |
------|--------------------------------|
08:00 | Copy Vercel URL                | ⏱️
------|--------------------------------|
08:05 | Go to Supabase                 | ⏱️
------|--------------------------------|
08:10 | Run SQL migration              | ⏱️
      | Create tables                  |
------|--------------------------------|
08:15 | Database tables created        | ✅ Complete
------|--------------------------------|
08:20 | Test login at Vercel portal    | ⏱️
      | Submit test task               |
------|--------------------------------|
10:00 | Log in to WordPress.com        | ⏱️
------|--------------------------------|
10:05 | Add button linking to portal   | ⏱️
------|--------------------------------|
10:10 | Click button to test           | ✅ Works!
------|--------------------------------|
10:15 | 🎉 COMPLETE                    | ✅ LIVE

Total Time: ~15 minutes
```

---

## Dependencies & Connections

```
┌─────────────────────────────────────────────────────────┐
│                   Your Portal Stack                     │
└─────────────────────────────────────────────────────────┘

┌───────────────────┐  ┌──────────────────┐  ┌──────────────┐
│  GitHub Repo      │  │  Vercel Hosting  │  │   Supabase   │
│                   │  │                  │  │   Database   │
│ - Next.js Code    │→ │ - Build & Deploy │→ │ - Users      │
│ - Components      │  │ - Host Frontend  │  │ - Tasks      │
│ - Database Schema │  │ - Run API Routes │  │ - Auth       │
└───────────────────┘  └──────────────────┘  └──────────────┘
         ↑                                            ↑
         │                                            │
         └────────────────────────────────────────────┘
                  Connected via:
              Environment Variables
        (NEXT_PUBLIC_SUPABASE_URL, 
         NEXT_PUBLIC_SUPABASE_ANON_KEY)
```

---

## Monitoring After Deploy

```
After deployment, check:

├─ Vercel Dashboard
│  ├─ Deployments tab → Latest should show ✅
│  ├─ Analytics tab → Check for errors
│  └─ Logs tab → No build errors
│
├─ Supabase Dashboard
│  ├─ Authentication → Users table
│  ├─ Database → tables/profiles (check for rows)
│  ├─ Database → tables/tasks (check for submissions)
│  └─ Logs → Check for RLS policy issues
│
└─ Test in Browser
   ├─ Open portal URL
   ├─ Create test account
   ├─ Verify email
   ├─ Log in
   └─ Submit task
```

---

## Quick Troubleshooting Flowchart

```
Does portal open?
│
├─ NO (404 or blank page)
│  │
│  └─ Problem: Build failed or wrong URL
│     │
│     ├─ Check Vercel → Deployments → build logs
│     └─ Re-deploy or check URL
│
└─ YES
   │
   ├─ Can you sign up?
   │  │
   │  ├─ NO
   │  │  └─ Supabase not connected
   │  │     └─ Check env variables in Vercel
   │  │
   │  └─ YES
   │     │
   │     ├─ Did you get confirmation email?
   │     │  │
   │     │  ├─ NO → Check email spam/settings
   │     │  │
   │     │  └─ YES
   │     │     │
   │     │     ├─ Can you log in?
   │     │     │  │
   │     │     │  ├─ NO → Check credentials
   │     │     │  │
   │     │     │  └─ YES → ✅ Portal works!
   │     │     │
   │     │     └─ Can you submit task?
   │     │        │
   │     │        ├─ NO → Database issue
   │     │        │       → Check SQL migration ran
   │     │        │
   │     │        └─ YES → ✅ All systems GO!
```

---

**Ready to deploy? See DEPLOY_NOW.md for step-by-step instructions.** 🚀
