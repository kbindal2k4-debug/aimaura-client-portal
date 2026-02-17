# AimAura Client Portal - User Flows

## Flow 1: New Client Onboarding

```
Landing Page (/)
    ↓ Client sees navbar with "Client Login"
    ↓
[Click "Client Login"]
    ↓
Login Page (/auth/login)
    ├─ Option 1: Have account? → Sign In
    └─ Option 2: No account? → Click "Sign up here"
    ↓
Sign Up Page (/auth/sign-up)
    ├─ Email address
    ├─ Company name
    ├─ Contact name
    ├─ Password
    └─ Confirm password
    ↓
[Click "Create Account"]
    ↓
Sign Up Success Page (/auth/sign-up-success)
    ├─ Shows: "Account Created!"
    ├─ Message: "Check your email to confirm"
    └─ Email sent to: [client@company.com]
    ↓
Client checks email
    ├─ Finds confirmation email
    ├─ Clicks confirmation link
    └─ Link redirects to /auth/callback
    ↓
Email Confirmed
    ↓
Redirects to Dashboard (/client/dashboard)
    ↓
Dashboard Page
    ├─ Welcome message: "Welcome back!"
    ├─ Email shown: "Signed in as client@company.com"
    ├─ Tab 1: "My Tasks" (empty on first visit)
    └─ Tab 2: "Submit New Task"
    ↓
ONBOARDING COMPLETE ✓
```

## Flow 2: Submitting a Campaign Task

```
Dashboard (/client/dashboard)
    ↓
[Click "Submit New Task" tab]
    ↓
Task Submission Form appears
    ├─ Campaign Title *
    │  └─ e.g., "Product Launch - Gaming"
    ├─ Campaign Description *
    │  └─ Detailed overview
    ├─ Target Subreddits *
    │  └─ "r/gaming, r/technology, r/startups"
    ├─ Brand/Product Info *
    │  └─ About your company/product
    ├─ Campaign Goals *
    │  └─ "Drive awareness, increase signups"
    └─ Priority Level
       └─ Dropdown: Low / Medium / High
    
    [Submit Campaign Button]
    ↓
Form Validation
    ├─ Check all required fields filled
    └─ Show error if missing data
    ↓
If Valid → Submit to Supabase
    ↓
Success Message
    ├─ Shows: "Task submitted successfully!"
    ├─ Message: "Your campaign will be reviewed shortly"
    └─ Auto-refresh after 1.5 seconds
    ↓
Redirects to "My Tasks" tab
    ↓
Task appears in list with "pending" status
    ├─ Title: "Product Launch - Gaming"
    ├─ Status badge: "Pending" (yellow)
    ├─ Priority badge: "Medium"
    ├─ Target subreddits: [r/gaming] [r/technology] [r/startups]
    ├─ Created: "Today at 2:34 PM"
    └─ Updated: "Today at 2:34 PM"
    ↓
TASK SUBMITTED ✓
```

## Flow 3: Tracking Campaign Progress

```
Dashboard (/client/dashboard)
    ↓
[Click "My Tasks" tab]
    ↓
Task List Page
    ├─ Shows all submitted campaigns
    └─ Tasks sorted by newest first
    
    For each task:
    ├─ Title
    ├─ Description preview
    ├─ Status: pending → in_progress → completed
    ├─ Priority: low/medium/high
    ├─ Subreddits targeted
    ├─ Brand info
    ├─ Campaign goals
    ├─ Created date/time
    └─ Last updated date/time
    ↓
Checking Back Later (same day or next day)
    ↓
Client logs back in
    ↓
Dashboard (/client/dashboard) → "My Tasks"
    ↓
Sees same task with updated status:
    
    Original:    New Status:
    Pending  →   In Progress
    
    Status badge changes:
    Yellow → Blue
    
    Text shows: "In Progress"
    ↓
Client continues to track
    ↓
Final Status Update:
    
    In Progress → Completed
    Blue → Green
    ↓
Task Complete! ✓
```

## Flow 4: Multiple Campaigns

```
Campaign 1: Product Launch
    Status: Completed ✓
    Created: Jan 15
    
Dashboard shows all campaigns
    ↓
Campaign 2: Community Engagement  
    Status: In Progress ⏳
    Created: Jan 18
    
    ↓
Campaign 3: Feedback Collection
    Status: Pending ⏸️
    Created: Jan 20
    
    ↓
Client can track all simultaneously:
    ├─ See which campaigns are done
    ├─ Know which are active
    └─ Know what's waiting to start
```

## Flow 5: Admin/Team Status Update

```
You (AimAura Team)
    ↓
Log into Supabase Dashboard
    ↓
Table Editor → Select "tasks" table
    ↓
Find client's task
    ├─ Search by title or client name
    └─ Filter by status
    ↓
Open task row
    ↓
Update Status field:
    Pending → In Progress
    ↓
Click Save
    ↓
Database updated immediately
    ↓
Client logs into portal
    ↓
Dashboard auto-refreshes
    ↓
Task status now shows: "In Progress" ⏳
    ↓
Client gets real-time visibility ✓
    
(Optional: Add internal notes for your team)
```

## Flow 6: Session Management

```
Client on Dashboard
    ↓
Left logged in → Session active
    ├─ Can view tasks
    ├─ Can submit new tasks
    └─ Session token valid
    ↓
Inactivity timeout (optional feature)
    ↓
Session expires
    ↓
Client clicks something
    ↓
Redirected to login page
    ↓
Client logs back in with credentials
    ↓
Session restored
    ↓
Back to dashboard
```

## Flow 7: Error Scenarios

### Scenario A: Forgot Password
```
Login Page (/auth/login)
    ↓
[Forgot password? - Not yet implemented]
    ↓
Future: Would send reset email
```

### Scenario B: Email Already Exists
```
Sign Up Page (/auth/sign-up)
    ↓
Enter email that already exists
    ↓
Click "Create Account"
    ↓
Error: "Email already in use"
    ↓
Client enters different email or logs in instead
```

### Scenario C: Weak Password
```
Sign Up Page (/auth/sign-up)
    ↓
Enter password < 6 characters
    ↓
Click "Create Account"
    ↓
Error: "Password must be at least 6 characters"
    ↓
Client enters stronger password
```

### Scenario D: Email Confirmation Link Expired
```
Client checks email after 24 hours
    ↓
Clicks confirmation link
    ↓
Link expired or invalid
    ↓
Redirected to /auth/error
    ↓
Shows: "Authentication Error"
    ↓
Options:
    ├─ "Back to Login" - try signing up again
    └─ "Sign Up Again" - create new account
```

## Flow 8: Account Management

```
Dashboard Header
    ↓
Shows: "Signed in as client@company.com"
    ↓
[Logout Button] visible
    ↓
Click "Logout"
    ↓
Session cleared
    ↓
Redirected to Login Page (/auth/login)
    ↓
Can log back in with email/password
```

## Visual Status Indicators

### Status Badges
```
Pending      → Yellow badge  ⏸️  "Not started yet"
In Progress  → Blue badge   ⏳  "We're working on it"
Completed    → Green badge  ✓   "All done!"
On Hold      → Gray badge   ⛔  "Paused temporarily"
```

### Priority Badges
```
Low    → Blue outline   💤  "No rush"
Medium → Amber outline  ⚠️   "Standard timeline"  
High   → Red outline    🔥   "Urgent/ASAP"
```

### Responsive Design

**Desktop:** Full sidebar + main content
```
┌─────────────────────────────────┐
│  AimAura    Process Stats  [Login]
├─────────────────────────────────┤
│                                 │
│  Client Dashboard               │
│  ┌─────────────────────────┐   │
│  │ My Tasks | New Task     │   │
│  └─────────────────────────┘   │
│                                 │
│  [Task Card 1]                  │
│  [Task Card 2]                  │
│  [Task Card 3]                  │
│                                 │
└─────────────────────────────────┘
```

**Mobile:** Stack view + hamburger menu
```
┌──────────────────┐
│ ☰ AimAura [Login]│
├──────────────────┤
│                  │
│ My Tasks | New   │
│ [Task 1]         │
│ [Task 2]         │
│ [Task 3]         │
│                  │
└──────────────────┘
```

## URL Navigation Map

```
Public Pages:
/                          → Landing page
/auth/login               → Sign in
/auth/sign-up             → Register
/auth/sign-up-success     → Confirmation page
/auth/callback            → Email confirmation handler
/auth/error               → Error page

Protected Pages (require login):
/client/dashboard         → Main dashboard
/client/dashboard?tab=tasks    → Tasks view
/client/dashboard?tab=new      → Submit new task

Redirects:
/auth/sign-up → /auth/sign-up-success (after signup)
/auth/callback → /client/dashboard (after email confirm)
/auth/login → /client/dashboard (after successful login)
Any protected page → /auth/login (if not authenticated)
```

## State Management

### Session State
```
User not logged in → UNAUTHENTICATED
    ↓ [Login/Signup]
User logged in → AUTHENTICATED
    ↓ [Logout]
User logged out → UNAUTHENTICATED
```

### Task State
```
New task submitted → PENDING
    ↓ [Team starts working]
Started → IN_PROGRESS
    ↓ [Completed successfully]
Done → COMPLETED

Alternative paths:
IN_PROGRESS → ON_HOLD (paused)
ON_HOLD → IN_PROGRESS (resumed)
ANY → COMPLETED (finished)
```

## Data Flow

```
┌─ Client (Browser)
│  └─ React Components
│     ├─ Login form
│     ├─ Sign up form
│     ├─ Dashboard
│     ├─ Task submission form
│     └─ Task list
│
├─ Supabase (Backend)
│  ├─ Authentication
│  │  ├─ User signup
│  │  ├─ Email verification
│  │  └─ Session management
│  │
│  └─ Database
│     ├─ profiles table
│     └─ tasks table
│
└─ External
   └─ Email provider (confirmations)
```

## Timeline Example

```
9:00 AM - Client signs up
         ↓
9:01 AM - Email confirmation sent
         ↓
9:05 AM - Client confirms email
         ↓
9:06 AM - Client logs in
         ↓
9:07 AM - Submits "Product Launch" campaign
         Status: PENDING
         ↓
10:30 AM - Your team reviews & updates status
         Status: IN_PROGRESS
         ↓
2:00 PM - Client checks dashboard
         Sees: IN_PROGRESS
         ↓
4:30 PM - Your team completes work
         Status: COMPLETED
         ↓
Next day - Client sees: COMPLETED ✓
```

---

These flows represent the complete user experience for both clients and your team!
