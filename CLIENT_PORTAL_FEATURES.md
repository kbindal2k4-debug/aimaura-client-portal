# AimAura Client Portal - Features & Usage

## What is the Client Portal?

The Client Portal is a dedicated web application where your Reddit marketing clients can:
- Create accounts securely
- Submit Reddit marketing campaign tasks
- Track the status of their campaigns in real-time
- Manage their campaign information

## User Journeys

### 1. New Client Registration

1. Client visits your website
2. Clicks "Client Login" in the navbar
3. Clicks "Sign up here"
4. Fills in:
   - Email address
   - Company name
   - Contact name
   - Password
5. Confirms email address (link sent via email)
6. Logs into the dashboard

### 2. Submitting a Campaign Task

1. Client logs in to dashboard
2. Goes to "Submit New Task" tab
3. Fills campaign details:
   - **Campaign Title**: Name of the marketing campaign
   - **Campaign Description**: Overview of what they want to accomplish
   - **Target Subreddits**: Which subreddits to focus on (e.g., r/gaming, r/technology)
   - **Brand/Product Info**: Details about their product/service
   - **Campaign Goals**: What they want to achieve (awareness, traffic, signups, etc.)
   - **Priority Level**: Low, Medium, or High urgency
4. Clicks "Submit Campaign"
5. Task appears in "My Tasks" tab

### 3. Tracking Campaign Progress

1. Client views "My Tasks" tab
2. Sees all their submitted campaigns with:
   - **Status badges**: Pending → In Progress → Completed or On Hold
   - **Priority indicators**: Low/Medium/High
   - **Target subreddits**: Visual tags showing which subreddits are targeted
   - **Timestamps**: When campaign was created and last updated
   - **Full details**: Brand info and goals displayed on each card

## Key Features

### Authentication & Security
✅ Email-based authentication
✅ Password hashing with bcrypt
✅ Email confirmation required
✅ Session management
✅ Row-level security (RLS) - clients only see their own data

### Campaign Management
✅ Create new campaigns with rich details
✅ Track multiple campaigns simultaneously
✅ Filter by status (pending, in_progress, completed, on_hold)
✅ Sort by priority (low, medium, high)
✅ View campaign history

### User Experience
✅ Clean, intuitive dashboard
✅ Real-time updates
✅ Mobile responsive design
✅ Dark/light theme support
✅ Loading states and error handling

## Dashboard Pages

### `/auth/login`
- Email and password login
- Link to registration page
- Error handling for failed login

### `/auth/sign-up`
- New account creation
- Company and contact information
- Password confirmation
- Email verification required

### `/client/dashboard`
- Main hub for logged-in clients
- Tabs for "My Tasks" and "Submit New Task"
- Quick access to submit new campaigns
- View all campaign history and status

## Data Model

### Profiles Table
- Stores client company information
- Created automatically on signup
- Linked to Supabase auth users

### Tasks Table
- Stores all campaign submissions
- Fields: title, description, subreddits, brand_info, campaign_goals, status, priority
- Timestamps for creation and updates
- Status values: pending, in_progress, completed, on_hold

## For Your Team

### Viewing Client Tasks
1. Log into Supabase dashboard
2. Go to "Table Editor"
3. Select "tasks" table
4. You can filter by status, priority, or user

### Updating Campaign Status
1. Open the task in Supabase
2. Click the "status" field
3. Change to: in_progress, completed, or on_hold
4. Updates sync to client immediately

### Adding Internal Notes
Use the "notes" field to track:
- Team assignments
- Internal progress
- Next steps
- Timeline updates

## URL Structure

```
Landing Page: /
Client Login: /auth/login
Sign Up: /auth/sign-up
Email Confirmation: /auth/callback
Dashboard: /client/dashboard
```

## Email Template (Supabase)

The email confirmation link is sent by Supabase and includes:
- Confirmation button
- Direct confirmation link
- Your company branding (customizable)

## Security Considerations

- All client data is encrypted in transit (HTTPS)
- Passwords hashed with Supabase Auth
- Each client only sees their own data (RLS policies)
- No sensitive data in URLs
- Sessions expire after inactivity
- Email confirmation prevents spam signups

## Customization Options

You can customize:
- Email templates (in Supabase dashboard)
- Dashboard branding
- Campaign form fields
- Status options
- Priority levels
- Confirmation email redirect URL

## Common Use Cases

**Scenario 1: New Client Onboarding**
→ Send client the portal link
→ Client creates account
→ Client submits first campaign
→ You receive notification (can add)
→ Update status as you work on it

**Scenario 2: Multiple Campaigns per Client**
→ Client can submit unlimited campaigns
→ Each tracked independently
→ Different priorities and timelines
→ Easy status management

**Scenario 3: Team Collaboration**
→ Client submits campaign
→ Team reviews in Supabase
→ Updates status to "in_progress"
→ Client sees real-time update
→ Team adds notes for internal tracking

## Performance

- Fast page load times (~1-2 seconds)
- Real-time status updates
- Optimized database queries
- Responsive on mobile/tablet/desktop
- Automatic retry on network errors

## Next Steps

1. ✅ Set up Supabase database (follow SETUP_CLIENT_PORTAL.md)
2. ✅ Deploy to Vercel
3. ⭕ Add email notifications (optional)
4. ⭕ Create admin dashboard for team (optional)
5. ⭕ Add file upload for campaign materials (optional)
6. ⭕ Create progress update notifications (optional)

## Support

For issues or questions:
- Check SETUP_CLIENT_PORTAL.md troubleshooting section
- Review Supabase logs in dashboard
- Check client browser console for errors
