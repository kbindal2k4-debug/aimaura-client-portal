# Client Portal Integration Checklist

## Pre-Deployment

### Environment Variables ✓
- [ ] `NEXT_PUBLIC_SUPABASE_URL` set in Vercel
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` set in Vercel
- [ ] Values match Supabase project settings

### Database Setup ✓
- [ ] Supabase project created
- [ ] `profiles` table created with RLS policies
- [ ] `tasks` table created with RLS policies
- [ ] Auto-create profile trigger configured
- [ ] All policies tested

### Dependencies ✓
- [ ] `@supabase/ssr` installed
- [ ] `@supabase/supabase-js` installed
- [ ] Run `pnpm install` if needed

### Testing ✓
- [ ] Test registration flow
- [ ] Test email confirmation
- [ ] Test login flow
- [ ] Test task submission
- [ ] Test task display
- [ ] Test logout
- [ ] Test on mobile device

## Deployment

### Pre-Deployment
- [ ] All tests pass locally
- [ ] No console errors
- [ ] No build warnings
- [ ] Database backups taken

### Deployment Steps
```bash
# 1. Push to Git
git add .
git commit -m "Add client portal"
git push origin main

# 2. Vercel deployment (automatic or manual)
# If using GitHub integration, deployment happens automatically
# Otherwise, use "Publish" button in v0 UI

# 3. Set environment variables in Vercel
# Go to Project Settings > Environment Variables
# Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY

# 4. Re-deploy after env vars are set
```

### Post-Deployment
- [ ] Test login page accessible
- [ ] Test registration works
- [ ] Test database connection
- [ ] Monitor Supabase logs for errors
- [ ] Test with real email address

## Client Communication

### Email Template (send to clients)
```
Subject: Your AimAura Client Portal is Ready!

Hi [Client Name],

We've set up a dedicated portal for you to submit and track your Reddit marketing campaigns.

🔗 Portal URL: [your-domain.com]

Getting Started:
1. Click "Client Login" in the top right
2. Create your account with your company information
3. Confirm your email address
4. Submit your first campaign task
5. We'll get started right away!

You can track all your campaigns in real-time:
- View status updates (pending → in progress → completed)
- See which subreddits we're targeting
- Track timelines and priorities

Questions? Reply to this email!

Best regards,
AimAura Team
```

## Monitoring & Maintenance

### Daily
- [ ] Check Supabase for failed queries
- [ ] Monitor client submissions
- [ ] Update campaign statuses

### Weekly
- [ ] Review new client signups
- [ ] Check for any errors in logs
- [ ] Update status for active campaigns

### Monthly
- [ ] Backup Supabase data
- [ ] Review client feedback
- [ ] Plan feature improvements

## Common Setup Issues & Solutions

### Issue: "NEXT_PUBLIC_SUPABASE_URL not defined"
**Solution:** 
- Add environment variables to Vercel
- Re-deploy after adding variables
- Clear browser cache

### Issue: "RLS policy violation"
**Solution:**
- Check policies created correctly in SETUP_CLIENT_PORTAL.md
- Verify user is logged in
- Ensure trigger created to auto-add profiles

### Issue: "Email confirmation link broken"
**Solution:**
- Check `emailRedirectTo` in sign-up code
- Ensure URL is correct for your domain
- Verify email provider settings in Supabase

### Issue: Tasks not showing
**Solution:**
- Ensure user profile was created (check profiles table)
- Verify RLS policies allow SELECT for tasks
- Check network tab for API errors

## Security Checklist

- [ ] RLS policies are in place
- [ ] No sensitive data in URLs
- [ ] HTTPS enforced (automatic with Vercel)
- [ ] Sessions expire after inactivity
- [ ] Passwords hashed securely
- [ ] No API keys in client code
- [ ] Email validation in place

## Performance Optimization

- [ ] Dashboard loads in < 2 seconds
- [ ] Form submission responds quickly
- [ ] No N+1 queries
- [ ] Images optimized (if any)
- [ ] CSS minified (automatic)
- [ ] JS code split appropriately

## Scalability Preparation

If you expect high volume:
- [ ] Set up database backups
- [ ] Monitor Supabase concurrent connections
- [ ] Consider connection pooling if needed
- [ ] Plan for additional storage
- [ ] Set up analytics/monitoring

## Optional Features to Add Later

**Phase 2:**
- [ ] File upload for campaign materials
- [ ] Email notifications on status changes
- [ ] Admin dashboard

**Phase 3:**
- [ ] Task filtering and search
- [ ] Bulk operations
- [ ] Campaign templates

**Phase 4:**
- [ ] Team member management
- [ ] Granular permissions
- [ ] Audit logging

## Rollback Plan

If something goes wrong:
```bash
# 1. Revert to previous Git commit
git revert HEAD

# 2. Redeploy to Vercel
# (automatic if using GitHub integration)

# 3. Check Supabase data integrity
# (Data is safe - only app code rolled back)

# 4. Investigate issue
# Review logs and error messages

# 5. Fix and test locally before re-deploying
```

## Go-Live Checklist

- [ ] Database fully set up and tested
- [ ] Environment variables configured
- [ ] Deployment successful
- [ ] SSL certificate working (HTTPS)
- [ ] Email confirmations working
- [ ] Test client can sign up and log in
- [ ] Task submission working
- [ ] Status updates visible in real-time
- [ ] No errors in browser console
- [ ] Mobile responsive
- [ ] Documentation complete
- [ ] Client email sent with portal link
- [ ] Team trained on status updates
- [ ] Support contact info configured
- [ ] Monitoring/alerts set up

## Launch Announcement

After everything is live:

```
📢 AimAura Client Portal is Live!

✨ New Features:
- Clients can now submit campaigns directly
- Real-time status tracking
- 24/7 access to campaign information

🎯 Quick Links:
- Portal: [your-domain.com]
- Getting Started: [your-domain.com]/client-setup
- Support: [support-email]

🚀 We're excited to make campaign management easier for you!
```

## Contacts & Resources

- **Supabase Support:** https://supabase.com/support
- **Vercel Support:** https://vercel.com/help
- **Documentation:** See SETUP_CLIENT_PORTAL.md
- **Features Guide:** See CLIENT_PORTAL_FEATURES.md

---

**Ready to launch? Start with the checklist above!**
