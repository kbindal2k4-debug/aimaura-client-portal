# AimAura Client Portal - Visual Overview

## 🎬 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENTS (Web Browser)                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Landing Page                                          │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ AimAura Marketing                                │ │ │
│  │  │ Process | Stats | Services | FAQ                │ │ │
│  │  │ [Get Started] [Client Login] ← NEW LINK          │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
│         ↓ [Client Login]                                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Authentication (NEW)                                  │ │
│  │  ├─ Login: /auth/login                               │ │
│  │  ├─ Sign Up: /auth/sign-up                           │ │
│  │  ├─ Confirmation: /auth/sign-up-success              │ │
│  │  ├─ Callback: /auth/callback                         │ │
│  │  └─ Error: /auth/error                               │ │
│  └────────────────────────────────────────────────────────┘ │
│         ↓ [Email Verified + Logged In]                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Client Dashboard (NEW): /client/dashboard            │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ Welcome [Logout Button]                          │ │ │
│  │  │ ┌──────────────────────────────────────────────┐ │ │ │
│  │  │ │ [My Tasks]  [Submit New Task]               │ │ │ │
│  │  │ ├──────────────────────────────────────────────┤ │ │ │
│  │  │ │ Task 1: Pending  [Tag] [Tag]               │ │ │ │
│  │  │ │ Task 2: In Progress [Tag] [Tag]            │ │ │ │
│  │  │ │ Task 3: Completed [Tag] [Tag]              │ │ │ │
│  │  │ └──────────────────────────────────────────────┘ │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│               NEXT.JS SERVER (Vercel)                       │
│  ├─ Pages: Auth + Dashboard                                │
│  ├─ Middleware: Authentication checks                      │
│  ├─ API: Session management                                │
│  └─ SSR: Page rendering                                    │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│              SUPABASE (Backend)                             │
│  ┌─────────────────┐      ┌──────────────────────────────┐ │
│  │ Authentication  │      │ PostgreSQL Database         │ │
│  │ ├─ Sign Up      │      │ ├─ profiles table          │ │
│  │ ├─ Login        │      │ │  (company info)           │ │
│  │ ├─ Email Verify │      │ ├─ tasks table             │ │
│  │ └─ Sessions     │      │ │  (campaign data)          │ │
│  └─────────────────┘      │ ├─ RLS Policies            │ │
│                           │ └─ Triggers                 │ │
│                           └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│            EMAIL PROVIDER (Confirmations)                   │
│  └─ Sends verification link to client email                │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow Diagram

```
CLIENT SUBMITS CAMPAIGN
        ↓
    Form Data:
    - Title
    - Description
    - Subreddits
    - Brand Info
    - Goals
    - Priority
        ↓
    Validation Check
    (All required fields?)
        ↓
    Send to Supabase
    via Client SDK
        ↓
    ┌──────────────────────────┐
    │  SUPABASE INSERT         │
    ├──────────────────────────┤
    │ 1. Check Auth (User OK?)  │
    │ 2. Check RLS (Own data?)  │
    │ 3. Validate Data         │
    │ 4. Store in tasks table  │
    └──────────────────────────┘
        ↓
    Success Response
        ↓
    Client Dashboard Updated
    Task appears with status: PENDING
        ↓
    ═══════════════════════════════
        ↓
YOU UPDATE STATUS IN SUPABASE
        ↓
    Click on task in Supabase
    Change status → IN_PROGRESS
    Click Save
        ↓
    Database Updated
        ↓
    ═══════════════════════════════
        ↓
CLIENT LOGS INTO DASHBOARD
        ↓
    Dashboard Queries Tasks
        ↓
    Supabase Returns:
    - Task list with
    - NEW STATUS: IN_PROGRESS
        ↓
    Client sees:
    - Task status changed
    - Updated timestamp
    - Blue "In Progress" badge
```

## 🔄 User Journey Timeline

```
DAY 1: REGISTRATION
├─ 9:00 AM - Client discovers your portal
├─ 9:01 AM - Clicks "Client Login"
├─ 9:02 AM - Creates account
│           (email, company, name, password)
├─ 9:03 AM - Submits form
├─ 9:03 AM - Email confirmation sent
├─ 9:05 AM - Client checks email
├─ 9:06 AM - Clicks confirmation link
├─ 9:07 AM - Logged into dashboard
└─ SUCCESS: Account created ✓

DAY 1: FIRST CAMPAIGN (afternoon)
├─ 2:00 PM - Client returns to portal
├─ 2:01 PM - Clicks "Submit New Task"
├─ 2:02 PM - Fills campaign details
├─ 2:03 PM - Selects priority
├─ 2:04 PM - Clicks "Submit Campaign"
├─ 2:05 PM - Task appears in "My Tasks"
├─ 2:05 PM - Status: PENDING (yellow)
└─ SUCCESS: Task submitted ✓

DAY 2: YOUR TEAM REVIEWS (morning)
├─ 9:00 AM - You review task in Supabase
├─ 9:15 AM - Update status → IN_PROGRESS
├─ 9:15 AM - Update timestamp auto-updates
└─ SUCCESS: Database updated ✓

DAY 2: CLIENT CHECKS (afternoon)
├─ 2:00 PM - Client logs into portal
├─ 2:01 PM - Views "My Tasks"
├─ 2:02 PM - Sees status changed
│           Badge now BLUE
│           Text says "In Progress"
│           Timestamp updated
├─ 2:02 PM - Knows you're working on it
└─ SUCCESS: Client sees real-time update ✓

DAY 4: CAMPAIGN COMPLETES (morning)
├─ 11:00 AM - Your team finishes campaign
├─ 11:01 AM - Update status → COMPLETED
├─ 11:01 AM - Update timestamp
└─ SUCCESS: Status updated ✓

DAY 4: CLIENT SEES COMPLETION (afternoon)
├─ 3:00 PM - Client logs in
├─ 3:01 PM - Views "My Tasks"
├─ 3:02 PM - Task now shows COMPLETED
│           Green badge ✓
│           Completion timestamp visible
├─ 3:02 PM - Campaign journey complete!
└─ SUCCESS: Client happy ✓
```

## 📱 Interface Layouts

### DESKTOP VIEW
```
┌───────────────────────────────────────────────────────────┐
│ [A] AimAura    Process  Stats  Services  FAQ   [Login] [Start] │
└───────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────┐
│                                                           │
│  Client Dashboard                    [Logout]            │
│  Welcome back!                                            │
│                                                           │
│  Signed in as: client@company.com                        │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ [My Tasks]    [Submit New Task]                    │ │
│  ├─────────────────────────────────────────────────────┤ │
│  │                                                     │ │
│  │ Your Tasks (sorted by newest)                      │ │
│  │                                                     │ │
│  │ ┌──────────────────────────────────────────────┐  │ │
│  │ │ Product Launch - Gaming                       │  │ │
│  │ │ Yellow Badge: Pending  Medium Priority        │  │ │
│  │ │ Subreddits: [r/gaming] [r/tech] [r/startup]  │  │ │
│  │ │ Brand: Our gaming product for Gen Z...        │  │ │
│  │ │ Goals: Drive awareness, increase signups...   │  │ │
│  │ │ Created: Today at 2:34 PM                     │  │ │
│  │ └──────────────────────────────────────────────┘  │ │
│  │                                                     │ │
│  │ ┌──────────────────────────────────────────────┐  │ │
│  │ │ Campaign Q1 2024                              │  │ │
│  │ │ Green Badge: Completed  High Priority         │  │ │
│  │ │ [Task 2 details...]                           │  │ │
│  │ └──────────────────────────────────────────────┘  │ │
│  │                                                     │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

### MOBILE VIEW
```
┌─────────────────────────┐
│ ☰ AimAura      [Login]  │
└─────────────────────────┘

┌─────────────────────────┐
│                         │
│ Client Dashboard        │
│ [Logout]                │
│                         │
│ Welcome back!           │
│ client@company.com      │
│                         │
│ ┌───────────────────┐   │
│ │ [My Tasks|Submit] │   │
│ └───────────────────┘   │
│                         │
│ ┌───────────────────┐   │
│ │ Task 1: Pending   │   │
│ │ [r/gaming]        │   │
│ │ Details...        │   │
│ └───────────────────┘   │
│                         │
│ ┌───────────────────┐   │
│ │ Task 2: Complete  │   │
│ │ [r/tech]          │   │
│ │ Details...        │   │
│ └───────────────────┘   │
│                         │
└─────────────────────────┘
```

## 🎨 Component Hierarchy

```
App Layout
├── Navbar (updated)
│   ├── Logo/Brand
│   ├── Navigation Links
│   ├── [Get Started]
│   └── [Client Login] ← NEW
│
├── Route: /
│   └── Landing Page (existing)
│
├── Route: /auth/*
│   ├── Auth Layout (NEW)
│   ├── Login Page (NEW)
│   │   ├── Email Input
│   │   ├── Password Input
│   │   ├── [Sign In] Button
│   │   └── Link: "Sign up here"
│   │
│   ├── Sign Up Page (NEW)
│   │   ├── Email Input
│   │   ├── Company Input
│   │   ├── Contact Input
│   │   ├── Password Input
│   │   ├── Confirm Input
│   │   ├── [Create Account] Button
│   │   └── Link: "Sign in"
│   │
│   ├── Confirmation (NEW)
│   │   ├── Success Icon
│   │   ├── Message
│   │   └── [Back to Login]
│   │
│   └── Error Page (NEW)
│       ├── Error Icon
│       ├── Troubleshooting Tips
│       └── Links
│
└── Route: /client/dashboard
    ├── Client Layout (NEW)
    ├── Dashboard Page (NEW)
    │   ├── Header (Welcome + Logout)
    │   ├── Tabs Component
    │   │   ├── Tab 1: "My Tasks"
    │   │   │   └── TaskList Component (NEW)
    │   │   │       └── Multiple Task Cards
    │   │   │           ├── Status Badge
    │   │   │           ├── Priority Badge
    │   │   │           ├── Subreddit Tags
    │   │   │           ├── Content
    │   │   │           └── Timestamps
    │   │   │
    │   │   └── Tab 2: "Submit New Task"
    │   │       └── TaskSubmissionForm (NEW)
    │   │           ├── Title Input
    │   │           ├── Description TextArea
    │   │           ├── Subreddits TextArea
    │   │           ├── Brand TextArea
    │   │           ├── Goals TextArea
    │   │           ├── Priority Selector
    │   │           ├── Error Message (if any)
    │   │           └── [Submit] Button
    │   │
    │   └── Footer (optional)
```

## 🔐 Security Layers

```
REQUEST COMES IN
    ↓
┌─────────────────────────┐
│ MIDDLEWARE              │
│ Check if authenticated? │
│ YES ↓  NO ↓            │
│     │   Redirect
│     │   to /auth/login
└─────────────────────────┘
    ↓
┌─────────────────────────┐
│ COMPONENT RENDERS       │
│ Load user data from     │
│ Supabase                │
└─────────────────────────┘
    ↓
┌─────────────────────────┐
│ USER SUBMITS FORM       │
│ Form validation check   │
└─────────────────────────┘
    ↓
┌─────────────────────────┐
│ SEND TO SUPABASE        │
│ Client SDK (encrypted)  │
└─────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ SUPABASE SERVER                 │
│ 1. Auth Check (is user logged?) │
│ 2. Session Valid?               │
│ 3. RLS Check (own data?)        │
│ 4. Validate input               │
│ 5. Sanitize data                │
└─────────────────────────────────┘
    ↓
┌─────────────────────────┐
│ DATABASE               │
│ Insert into table      │
│ with user_id           │
└─────────────────────────┘
    ↓
✓ SECURE ✓
```

## 📈 Status Progression

```
Task Submitted
        ↓
    [PENDING] ⏸️ (Yellow)
        ↓ Team starts work
    [IN_PROGRESS] ⏳ (Blue)
        ↓ Team completes
    [COMPLETED] ✓ (Green)

Alternative:
    [IN_PROGRESS] ↓ Pause
    [ON_HOLD] ⛔ (Gray)
        ↓ Resume
    [IN_PROGRESS]
```

## 🎯 Feature Checklist Matrix

```
┌─────────────────────────┬────────────┬──────────┐
│ Feature                 │ Status     │ Ready    │
├─────────────────────────┼────────────┼──────────┤
│ Authentication          │ ✓ Built   │ ✓ Yes    │
│ Email Confirmation      │ ✓ Built   │ ✓ Yes    │
│ Dashboard               │ ✓ Built   │ ✓ Yes    │
│ Task Submission         │ ✓ Built   │ ✓ Yes    │
│ Task Tracking           │ ✓ Built   │ ✓ Yes    │
│ Real-time Updates       │ ✓ Built   │ ✓ Yes    │
│ Mobile Responsive       │ ✓ Built   │ ✓ Yes    │
│ Dark/Light Theme        │ ✓ Built   │ ✓ Yes    │
│ Security (RLS)          │ ✓ Built   │ ✓ Yes    │
│ Documentation           │ ✓ Built   │ ✓ Yes    │
├─────────────────────────┼────────────┼──────────┤
│ File Upload             │ ○ Planned │ Later    │
│ Email Notifications     │ ○ Planned │ Later    │
│ Admin Dashboard         │ ○ Planned │ Later    │
│ Team Management         │ ○ Planned │ Later    │
└─────────────────────────┴────────────┴──────────┘
```

## 🚀 Deployment Pipeline

```
Local Development
    ↓ npm run dev
┌──────────────────┐
│ http://localhost │
│ :3000            │
└──────────────────┘
    ↓ Test everything
    ↓ git push
GitHub Repository
    ↓ Auto-trigger
┌──────────────────┐
│ Vercel Builder   │
│ • Build Next.js  │
│ • Run tests      │
│ • Create build   │
└──────────────────┘
    ↓ If successful
┌──────────────────┐
│ Vercel Production│
│ • Deploy code    │
│ • Start server   │
│ • Point DNS      │
└──────────────────┘
    ↓
Live URL
https://yourdomain.com
    ↓
Clients can access!
```

## 💾 Data Relationships

```
PostgreSQL Database

┌──────────────────┐
│ auth.users       │
│ (Supabase Auth)  │
├──────────────────┤
│ id (UUID)        │
│ email (TEXT)     │
│ password (hashed)│
│ ...              │
└─────────┬────────┘
          │ 1:1
          │ FK: id
          │
┌─────────▼────────┐
│ profiles         │ ← Client info
├──────────────────┤
│ id (PK)          │
│ email            │
│ company_name     │
│ contact_name     │
│ phone            │
└─────────┬────────┘
          │ 1:∞
          │ FK: user_id
          │
┌─────────▼────────┐
│ tasks            │ ← Campaign data
├──────────────────┤
│ id (PK)          │
│ user_id (FK)     │
│ title            │
│ description      │
│ subreddits       │
│ brand_info       │
│ campaign_goals   │
│ status           │
│ priority         │
│ ...              │
└──────────────────┘
```

## 🎬 Click Flow Chart

```
                    Your Website (/)
                            │
                    [Client Login] ← Click here
                            │
                    /auth/login (Login Page)
                   ┌─────────────┴──────────┐
                   │                        │
            Already have   Don't have
            account?        account?
                   │                │
              [Sign In]         [Sign Up] → /auth/sign-up
                   │                │
          Credentials OK?    Validation OK?
                   │                │
                  YES               YES
                   │                │
         /auth/callback ← [Confirm Email Link]
                   │                │
            Email verified?  Email verified?
                   │                │
                  YES               YES
                   │                │
        Redirect to Dashboard
                   │
        /client/dashboard ← SUCCESS ✓
                   │
        ┌──────────┴──────────┐
        │                     │
    [My Tasks] tab    [New Task] tab
        │                     │
    Show all         Submit campaign
    campaigns        Form validation
        │                     │
    Click task    [Submit] button
    for details            │
                    Save to database
                           │
                    Redirect to
                    [My Tasks]
                           │
                    Task appears!
```

---

**This visual summary gives you the complete picture of how the client portal works!**
