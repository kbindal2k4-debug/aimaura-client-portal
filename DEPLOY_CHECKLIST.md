# Deployment Checklist - Mark as You Go ✓

## Pre-Deployment (Have These Ready)

- [ ] GitHub account created (https://github.com/signup)
- [ ] Vercel account created (https://vercel.com/signup)
- [ ] Supabase project info handy:
  - [ ] Project URL: `https://ozarbhakldozgvrzzkcd.supabase.co`
  - [ ] Anon Key: `sb_publishable_ChXCCQZ-oOZdLutkE4fOTw_Deljyc8H`
- [ ] WordPress.com dashboard access

---

## PHASE 1: Push to GitHub (5 minutes)

### Using v0 (Easiest)
- [ ] Open v0 project
- [ ] Click GitHub icon in sidebar
- [ ] Click "Connect GitHub"
- [ ] Create new repository `aimaura-client-portal`
- [ ] Authorize v0 to access GitHub
- [ ] Click "Push changes"
- [ ] Wait for push to complete
- [ ] ✅ Code is now on GitHub

### Using Command Line (Alternative)
- [ ] Open terminal
- [ ] Navigate to project folder: `cd ~/aimaura-client-portal`
- [ ] Run: `git init`
- [ ] Run: `git add .`
- [ ] Run: `git commit -m "Initial commit"`
- [ ] Run: `git remote add origin https://github.com/YOUR-USERNAME/aimaura-client-portal.git`
- [ ] Run: `git branch -M main`
- [ ] Run: `git push -u origin main`
- [ ] ✅ Code pushed to GitHub

---

## PHASE 2: Deploy to Vercel (3 minutes)

### Sign Up (If Needed)
- [ ] Go to https://vercel.com/signup
- [ ] Click "Continue with GitHub"
- [ ] Authorize Vercel
- [ ] Account created

### Import Project
- [ ] Go to https://vercel.com/dashboard
- [ ] Click "Add New" → "Project"
- [ ] Select `aimaura-client-portal` repository
- [ ] Click "Import"

### Configure Environment Variables
- [ ] Vercel shows "Environment Variables" section
- [ ] Add Variable 1:
  - [ ] Name: `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] Value: `https://ozarbhakldozgvrzzkcd.supabase.co`
  - [ ] Click "Add"
- [ ] Add Variable 2:
  - [ ] Name: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] Value: `sb_publishable_ChXCCQZ-oOZdLutkE4fOTw_Deljyc8H`
  - [ ] Click "Add"

### Deploy
- [ ] Click "Deploy"
- [ ] Wait for build (2-3 minutes)
- [ ] See message: "Congratulations, your project has been deployed!"
- [ ] Copy the deployment URL (e.g., `https://aimaura-client-portal.vercel.app`)
- [ ] ✅ Portal is LIVE at that URL

---

## PHASE 3: Set Up Database (5 minutes)

### Access Supabase
- [ ] Go to https://supabase.com
- [ ] Sign in
- [ ] Select project `ozarbhakldozgvrzzkcd`

### Create Tables
- [ ] Click "SQL Editor"
- [ ] Click "New Query"
- [ ] Open file: `scripts/01-create-tables.sql`
- [ ] Copy all contents
- [ ] Paste into Supabase query editor
- [ ] Click "Run"
- [ ] See green checkmark - migration successful
- [ ] ✅ Database tables created

### Verify Tables Exist
- [ ] Click "Table Editor"
- [ ] Verify `profiles` table exists
- [ ] Verify `tasks` table exists
- [ ] Check `tasks` table has these columns:
  - [ ] `id` (UUID)
  - [ ] `user_id` (UUID)
  - [ ] `title` (TEXT)
  - [ ] `description` (TEXT)
  - [ ] `status` (TEXT)
  - [ ] `priority` (TEXT)
  - [ ] `target_subreddits` (TEXT)
  - [ ] `created_at` (TIMESTAMP)

---

## PHASE 4: Test Portal (2 minutes)

### Test Sign Up
- [ ] Open Vercel URL in browser
- [ ] Click "Sign Up"
- [ ] Enter test email (use real email)
- [ ] Enter test password (min 6 chars)
- [ ] Enter company name
- [ ] Click "Sign Up"
- [ ] See message: "Check your email"
- [ ] ✅ Confirmation email sent

### Test Email Confirmation
- [ ] Check email inbox (may be in spam)
- [ ] Find confirmation email from Supabase
- [ ] Click confirmation link
- [ ] Browser shows: "Email confirmed"
- [ ] ✅ Email verified

### Test Login
- [ ] Go back to portal
- [ ] Click "Login"
- [ ] Enter test email and password
- [ ] Click "Login"
- [ ] See dashboard with "My Tasks" section
- [ ] ✅ Login works

### Test Task Submission
- [ ] Click "Submit New Task"
- [ ] Fill form:
  - [ ] Task Title: "Test Reddit Campaign"
  - [ ] Description: "Test campaign for verification"
  - [ ] Target Subreddits: "r/test,r/help"
  - [ ] Brand/Product: "AimAura Test"
  - [ ] Campaign Goals: "Test the portal"
  - [ ] Priority: "Medium"
- [ ] Click "Submit Task"
- [ ] See success message
- [ ] Task appears in "My Tasks" list
- [ ] ✅ Task submission works

### Verify in Supabase
- [ ] Go to Supabase dashboard
- [ ] Click "Table Editor"
- [ ] Click `tasks` table
- [ ] Should see your submitted task
- [ ] ✅ Data persisted to database

---

## PHASE 5: Link from WordPress (2 minutes)

### Access WordPress.com
- [ ] Go to your WordPress.com dashboard
- [ ] Go to "Pages" section
- [ ] Select "Home" (or create new page)
- [ ] Click "Edit"

### Add Portal Button
- [ ] Click "+" to add new block
- [ ] Search for "Button" block
- [ ] Type button text: `Client Portal Login`
- [ ] Click on button
- [ ] Set URL to your Vercel URL (e.g., `https://aimaura-client-portal.vercel.app`)
- [ ] Optional: Customize button color/size
- [ ] Save/Publish
- [ ] ✅ Button added to WordPress

### Test WordPress Link
- [ ] Go to your WordPress site (frontend)
- [ ] Find "Client Portal Login" button
- [ ] Click button
- [ ] Should open Vercel portal
- [ ] Try logging in with test account
- [ ] ✅ WordPress integration works

---

## PHASE 6: Optional - Custom Domain (5 minutes)

### Add Custom Domain to Vercel
- [ ] Go to Vercel dashboard
- [ ] Select your project
- [ ] Click "Settings" → "Domains"
- [ ] Type domain: `clients.aimaura.com` (or similar)
- [ ] Click "Add"
- [ ] Vercel shows DNS configuration

### Update DNS Records
- [ ] Log in to your domain registrar
- [ ] Go to DNS settings
- [ ] Add records Vercel provided (usually CNAME or A record)
- [ ] Save changes
- [ ] Wait 5-30 minutes for propagation
- [ ] Test: Visit `https://clients.aimaura.com`
- [ ] ✅ Custom domain working

### Update WordPress Link (If Using Custom Domain)
- [ ] Go back to WordPress.com
- [ ] Edit the button URL to new domain
- [ ] Change from Vercel URL to `https://clients.aimaura.com`
- [ ] Publish
- [ ] ✅ Custom domain live

---

## PHASE 7: Final Testing (5 minutes)

### Full Flow Test
- [ ] Start from WordPress site
- [ ] Click "Client Portal" button
- [ ] Should reach portal
- [ ] Create new test account
- [ ] Verify email
- [ ] Log in
- [ ] Submit a task with real details
- [ ] See task in "My Tasks"
- [ ] Check Supabase - task is there
- [ ] ✅ Complete flow works

### Browser Testing
- [ ] Test on desktop browser
- [ ] Test on tablet browser
- [ ] Test on mobile browser
- [ ] All should look good and function
- [ ] ✅ Responsive design works

### Security Check
- [ ] Try login with wrong password
- [ ] Should get error message
- [ ] Try accessing `/client/dashboard` without login
- [ ] Should redirect to login
- [ ] Log out and verify session ended
- [ ] ✅ Security working

---

## PHASE 8: Go Live (Tell Your Clients!)

### Prepare Client Instructions
- [ ] Write email to clients with:
  - [ ] Portal link: (your URL)
  - [ ] Instructions to sign up
  - [ ] What they can do (submit tasks, track progress)
  - [ ] Contact info if issues

### Send to Clients
- [ ] Create client list
- [ ] Send portal access email
- [ ] Include link
- [ ] Include login instructions
- [ ] Offer support if needed
- [ ] ✅ Clients notified

### Monitor First Week
- [ ] Check Vercel dashboard daily for errors
- [ ] Check Supabase for tasks being submitted
- [ ] Monitor email support (if setup)
- [ ] Fix any issues that come up
- [ ] ✅ System running smoothly

---

## Post-Deployment Maintenance

### Weekly
- [ ] Check Vercel dashboard for errors
- [ ] Check Supabase storage usage
- [ ] Review submitted tasks

### Monthly
- [ ] Review analytics in Vercel
- [ ] Check database performance
- [ ] Update documentation if needed

### As Needed
- [ ] Update task status when completing work
- [ ] Add new features
- [ ] Fix bugs or issues

---

## Success Indicators ✅

You're done when:

- ✅ Portal accessible from Vercel URL
- ✅ Can sign up, confirm email, log in
- ✅ Can submit tasks
- ✅ Tasks appear in database
- ✅ Button on WordPress links to portal
- ✅ Mobile responsive
- ✅ Clients receive invitations
- ✅ First client task submitted

---

## Troubleshooting Quick Links

| Problem | Solution |
|---------|----------|
| "Page not found" | Check Vercel deployment succeeded |
| Can't sign up | Check Supabase env variables in Vercel |
| Email not arriving | Check spam folder or Supabase SMTP |
| Can't submit tasks | Verify database tables created in Supabase |
| Mobile looks broken | Check responsive design or browser cache |
| WordPress link broken | Verify Vercel URL is correct |

---

## Documents Reference

Need help? Check these files:

- **Quick start:** `DEPLOY_NOW.md`
- **Detailed guide:** `VERCEL_DEPLOYMENT_GUIDE.md`
- **WordPress setup:** `WORDPRESS_INTEGRATION_GUIDE.md`
- **Database help:** `SETUP_CLIENT_PORTAL.md`
- **Troubleshooting:** `DEPLOYMENT_FLOWCHART.md`

---

## 🎉 Congratulations!

Once you've checked all boxes, your client portal is live and ready for business!

**Next steps:**
1. Monitor for the first week
2. Gather feedback from clients
3. Consider adding features (notifications, advanced reporting, etc.)
4. Scale as you grow

---

**Questions? Check the documentation or reach out for support.** 🚀
