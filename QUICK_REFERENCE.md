# Client Portal - Quick Reference Card

## 🚀 Get Started in 3 Steps

```
1. SET UP DATABASE
   → Follow SETUP_CLIENT_PORTAL.md
   → Run SQL in Supabase dashboard
   
2. SET ENVIRONMENT VARIABLES
   → Add to Vercel project settings
   → NEXT_PUBLIC_SUPABASE_URL
   → NEXT_PUBLIC_SUPABASE_ANON_KEY
   
3. TEST & DEPLOY
   → Test locally: http://localhost:3000/auth/login
   → Deploy to Vercel
```

## 📍 Key URLs

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/` | Marketing site |
| Client Login | `/auth/login` | Sign in |
| Sign Up | `/auth/sign-up` | Register account |
| Confirmation | `/auth/sign-up-success` | Email verify page |
| Dashboard | `/client/dashboard` | Main portal |

## 📋 Form Fields

### Sign Up Form
- Email (required)
- Company Name (required)
- Contact Name (required)
- Password (required, min 6 chars)
- Confirm Password (required)

### Task Submission Form
- Campaign Title (required)
- Campaign Description (required)
- Target Subreddits (required, comma-separated)
- Brand/Product Info (required)
- Campaign Goals (required)
- Priority Level (low/medium/high)

## 🔑 Key Features

✅ Email authentication
✅ Company profile on signup
✅ Unlimited campaign submissions
✅ Real-time status tracking
✅ Priority management
✅ Subreddit targeting
✅ RLS data security
✅ Mobile responsive
✅ Dark/light theme

## 📊 Task Status Options

| Status | Color | Meaning |
|--------|-------|---------|
| pending | Yellow | Not started |
| in_progress | Blue | Currently working |
| completed | Green | Done |
| on_hold | Gray | Paused |

## 🎯 Priority Levels

| Priority | Use When |
|----------|----------|
| Low | No rush, standard timeline |
| Medium | Standard urgency (default) |
| High | ASAP, urgent |

## 👤 User Roles

### Client
- ✓ Create account
- ✓ Submit campaigns
- ✓ View own tasks
- ✓ Track progress
- ✗ Cannot see other clients' data
- ✗ Cannot update status

### Team (Your Staff)
- ✓ View Supabase tables
- ✓ Update task status
- ✓ Add internal notes
- ✓ View all client data
- → Use Supabase dashboard directly

### Admin
- ✓ Everything Team can do
- ✓ Access logs
- ✓ Manage backups
- → Use Supabase admin panel

## 🗄️ Database Tables

### profiles
```sql
id (UUID) ← User ID
email (TEXT) ← Email address
company_name (TEXT) ← Client company
contact_name (TEXT) ← Contact person
phone (TEXT) ← Phone number
created_at (TIMESTAMP) ← Account creation
```

### tasks
```sql
id (UUID) ← Task ID
user_id (UUID) ← Client ID
title (TEXT) ← Campaign name
description (TEXT) ← Details
subreddit_targets (TEXT[]) ← [r/gaming, r/tech]
brand_info (TEXT) ← Company info
campaign_goals (TEXT) ← Goals
status (TEXT) ← pending/in_progress/completed/on_hold
priority (TEXT) ← low/medium/high
created_at (TIMESTAMP) ← Submission time
updated_at (TIMESTAMP) ← Last update
```

## 🔒 Security

| Feature | How It Works |
|---------|-------------|
| RLS | Clients see only their own data |
| Passwords | Hashed with bcrypt |
| Sessions | Secure token-based |
| Email verify | Confirmation link required |
| HTTPS | Automatic with Vercel |
| No APIs exposed | All via Supabase client SDK |

## 🛠️ Common Tasks

### For You (Team)

**Update a task status:**
1. Go to Supabase dashboard
2. Table Editor → tasks
3. Find the task
4. Change status column
5. Client sees update instantly

**Add internal notes:**
1. Same as above
2. Update "notes" column
3. Client cannot see (for team only)

**View all client tasks:**
1. Supabase dashboard
2. Table Editor → tasks
3. Filter by priority, status, or user
4. Export if needed

### For Clients

**Submit a campaign:**
1. Click "Submit New Task" tab
2. Fill all required fields
3. Choose priority
4. Click "Submit Campaign"
5. Done! Status updates tracked automatically

**Track progress:**
1. Go to "My Tasks" tab
2. See all campaigns
3. Check status badges
4. View details of each campaign

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 768px | Stack, hamburger menu |
| Tablet | 768-1024px | 2-column |
| Desktop | > 1024px | Full width |

## 🚨 Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| "Database not found" | Schema not created | Run SQL in SETUP_CLIENT_PORTAL.md |
| "RLS policy violation" | Policy not set | Recreate policies (see setup) |
| "Email not confirming" | Spam folder | Check spam, resend |
| "Tasks not saving" | RLS issue | Check user profile exists |
| "Can't login" | Wrong email/password | Reset if needed (future feature) |

## 📞 Support Resources

- **Setup:** SETUP_CLIENT_PORTAL.md
- **Features:** CLIENT_PORTAL_FEATURES.md
- **User Flows:** USER_FLOWS.md
- **Implementation:** IMPLEMENTATION_SUMMARY.md
- **Checklist:** INTEGRATION_CHECKLIST.md

## 🎨 Design System

### Colors (from existing theme)
- Primary: Teal/Cyan (accent)
- Background: Dark theme by default
- Foreground: Light text
- Muted: Grayed text

### Components Used
- Shadcn/ui Button, Input, Textarea
- Card, Badge, Tabs, Select
- Spinner, Empty state

## 📊 Performance Targets

| Metric | Target |
|--------|--------|
| Page load | < 2s |
| Login submit | < 1s |
| Task submit | < 2s |
| Dashboard load | < 2s |
| Mobile responsive | ✓ All pages |

## 🔄 Deployment Process

```bash
# 1. Local testing
npm run dev
# Test at http://localhost:3000

# 2. Commit and push
git add .
git commit -m "message"
git push

# 3. Vercel deploys automatically
# (if connected to GitHub)

# 4. Add env vars if not done
# Vercel dashboard > Settings > Env Vars

# 5. Redeploy if env vars added
# Vercel dashboard > Deployments > Redeploy
```

## ✅ Testing Checklist

- [ ] Can sign up new account
- [ ] Email confirmation works
- [ ] Can login
- [ ] Can submit task
- [ ] Task appears in list
- [ ] Can logout and login again
- [ ] Works on mobile
- [ ] No console errors

## 🎁 Bonus Features (Not Yet Implemented)

- File uploads
- Email notifications
- Admin dashboard
- Password reset
- Team management
- Advanced filtering
- Bulk operations
- Analytics

## 💾 Backup Strategy

```sql
-- Backup profiles
SELECT * FROM profiles;

-- Backup tasks
SELECT * FROM tasks;

-- Export as CSV from Supabase dashboard
-- Settings > Backups > Download
```

## 🔔 Email Templates (Customizable)

- Confirmation email (auto-generated by Supabase)
- Can customize in Supabase: Auth > Templates
- Add company branding/logo
- Customize email subject line
- Update confirmation link text

## 📈 Scaling Considerations

Current capacity:
- Unlimited clients
- Unlimited tasks per client
- No file upload limits set
- Query performance: Excellent
- Connection limit: Configurable

If scaling > 1000 tasks/day:
- Enable connection pooling
- Add read replicas
- Consider caching layer
- Monitor Supabase metrics

## 🎯 Next Steps After Launch

**Week 1:** Monitor for bugs, gather client feedback
**Week 2:** Add email notifications
**Week 3:** Create admin dashboard
**Month 2:** Add file uploads
**Month 3:** Team management features

---

**Print this page for quick reference!** 🖨️
