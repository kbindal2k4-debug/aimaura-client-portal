# Deploy Client Portal to Vercel

This guide walks you through deploying the AimAura Client Portal to Vercel from your WordPress.com site.

## Why Vercel?

- **Free tier** - Perfect for this use case
- **Zero-config Node.js** - Made for Next.js
- **Automatic deployments** - Push to GitHub, auto-deploys
- **Supabase integration** - Works seamlessly
- **Custom domain support** - clients.aimaura.com or your own

---

## Step 1: Create GitHub Repository

### 1a. Sign up for GitHub (if you don't have an account)
- Go to https://github.com/signup
- Create free account

### 1b. Create a new repository
- Click "New" in top left
- Repository name: `aimaura-client-portal`
- Description: "AimAura Client Task Portal"
- Make it **Public** (required for free GitHub/Vercel)
- Click "Create repository"

### 1c. Get your repository URL
- Copy the URL: `https://github.com/YOUR-USERNAME/aimaura-client-portal.git`

---

## Step 2: Push Code to GitHub

### On your computer, open terminal and run:

```bash
# Navigate to your project directory
cd /path/to/aimaura-client-portal

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial client portal commit"

# Add GitHub as remote
git remote add origin https://github.com/YOUR-USERNAME/aimaura-client-portal.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Alternatively**, if you're in v0:
1. Click the **GitHub icon** in the sidebar
2. Select "Connect GitHub"
3. Authorize v0 to access your GitHub
4. Select your new repository
5. Click "Push changes"

---

## Step 3: Deploy to Vercel

### 3a. Sign up for Vercel
- Go to https://vercel.com/signup
- Sign up with GitHub (easiest method)

### 3b. Import project
- Click "Add New..." → "Project"
- Select your repository `aimaura-client-portal`
- Click "Import"

### 3c. Configure environment variables
Vercel will ask for environment variables. Add these:

```
NEXT_PUBLIC_SUPABASE_URL=https://ozarbhakldozgvrzzkcd.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_ChXCCQZ-oOZdLutkE4fOTw_Deljyc8H
```

(Use the values you provided earlier)

### 3d. Deploy
- Click "Deploy"
- Wait ~2-3 minutes for deployment to complete
- You'll get a URL like: `https://aimaura-client-portal.vercel.app`

---

## Step 4: Set Up Custom Domain (Optional but Recommended)

### 4a. Add custom domain to Vercel
- In Vercel dashboard, click your project
- Go to "Settings" → "Domains"
- Enter domain: `clients.aimaura.com` or `portal.aimaura.com`
- Click "Add"

### 4b. Update DNS (varies by provider)
Vercel will show you DNS records to add to your domain provider:
- Usually A record or CNAME record
- Follow Vercel's specific instructions
- Takes 5-30 minutes to propagate

---

## Step 5: Set Up Database in Supabase

### 5a. Log in to Supabase
- Go to https://supabase.com
- Sign in with your account

### 5b. Open your project
- Select: `ozarbhakldozgvrzzkcd`

### 5c. Run SQL to create tables
- Go to "SQL Editor"
- Click "New Query"
- Copy and paste the contents of `scripts/01-create-tables.sql`
- Click "Run"

If you see errors about tables already existing, that's fine - just means they're already created.

### 5d. Enable Row Level Security (RLS)
- Go to "Authentication" → "Policies"
- Make sure RLS is enabled on `profiles` and `tasks` tables
- If you ran the SQL successfully, policies should be auto-created

---

## Step 6: Test the Portal

### Test login:
1. Go to your Vercel URL (or custom domain)
2. Click "Sign Up" or "Client Login"
3. Create a test account with your email
4. Check email for confirmation link
5. Confirm email
6. Log in
7. Try submitting a test task

**If email isn't arriving:**
- Check spam/promotions folder
- Verify Supabase SMTP is configured (usually auto-configured)
- Check Supabase dashboard for email settings

---

## Step 7: Link from WordPress.com

### 7a. Add button/link in WordPress
1. Log in to WordPress.com dashboard
2. Go to Pages (or create new page called "Client Portal")
3. Add a button/link pointing to your Vercel URL:
   - Text: "Client Portal Login"
   - URL: `https://clients.aimaura.com` (or your Vercel URL)

### 7b. Update navigation menu (optional)
1. Go to Customize → Menus
2. Add new menu item: "Client Portal"
3. Link to your Vercel URL
4. Save

### 7c. Add redirect at /portal (advanced)
If you want `/yoursite.com/portal` to redirect to Vercel:
- WordPress.com doesn't support URL rewrites by default
- Alternative: Add a simple landing page that redirects to Vercel
- Or just link directly in your menu

---

## Troubleshooting

### "Page not found" after deployment
- **Fix:** Check Vercel build logs for errors
- In Vercel dashboard, click "Deployments"
- Click on the failed deployment
- Check "Build Logs" for errors

### Environment variables not loading
- **Fix:** Redeploy after adding env vars
- In Vercel, go to Settings → Environment Variables
- Confirm both variables are there
- Click "Redeploy" button

### Supabase connection fails
- **Fix:** Verify env vars are exactly correct
- Check for extra spaces or typos
- Confirm database exists in Supabase

### Email confirmations not sending
- **Fix:** Check Supabase SMTP settings
- Go to Supabase → Auth → Email Templates
- Verify "Confirm signup link" is enabled
- Check "Redirect URL" is set to your Vercel domain

### Users can't submit tasks
- **Fix:** Database tables not created
- Go to Supabase SQL Editor
- Run the migration script from `scripts/01-create-tables.sql`
- Verify tables exist in "Table Editor"

---

## Deployment Checklist

- [ ] GitHub account created
- [ ] Repository created
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported to Vercel
- [ ] Environment variables added
- [ ] Initial deployment successful
- [ ] Database tables created in Supabase
- [ ] Test account created and can login
- [ ] Test task submission works
- [ ] Custom domain configured (optional)
- [ ] WordPress link/button added
- [ ] Portal tested from WordPress site

---

## Next Steps

1. **Monitor the portal** - Check Vercel dashboard for errors
2. **Test frequently** - Have team members test login/submission
3. **Set up analytics** - Optional: Add Vercel Analytics
4. **Update team** - Brief your team on how clients use portal
5. **Create help docs** - Share client login instructions

---

## Support

If you encounter issues:
1. Check **Vercel Logs**: Dashboard → Deployments → Click deployment → Build Logs
2. Check **Supabase Logs**: Dashboard → Logs → Recent logs
3. Check **Browser Console**: F12 → Console tab for frontend errors

---

## Cost

- **Vercel Free Tier**: $0/month (for ~100 users)
- **Supabase**: Free for up to 50,000 requests/month
- **Total Cost**: $0/month for typical usage

---

**You're now live! 🚀**

Your client portal is deployed and accessible to clients. They can now:
- Create accounts
- Submit Reddit marketing tasks
- Track task progress in real-time
