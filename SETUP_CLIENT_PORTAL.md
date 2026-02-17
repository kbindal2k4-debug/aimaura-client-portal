# Client Portal Setup Guide

## Overview
This guide walks you through setting up the AimAura client portal for task submissions and tracking.

## Prerequisites
- Supabase project created at: https://ozarbhakldozgvrzzkcd.supabase.co
- Environment variables configured in Vercel

## Step 1: Set Supabase Environment Variables

In your Vercel project settings (or `.env.local`), add:

```env
NEXT_PUBLIC_SUPABASE_URL=https://ozarbhakldozgvrzzkcd.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_ChXCCQZ-oOZdLutkE4fOTw_Deljyc8H
```

## Step 2: Create Database Tables in Supabase

1. Go to your Supabase dashboard: https://app.supabase.com
2. Navigate to your project
3. Click "SQL Editor" in the left sidebar
4. Create a new query and run each section below

### Create Profiles Table

```sql
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  company_name TEXT,
  contact_name TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);
```

### Create Tasks Table

```sql
CREATE TABLE IF NOT EXISTS tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  subreddit_targets TEXT[] DEFAULT ARRAY[]::TEXT[],
  brand_info TEXT,
  campaign_goals TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'on_hold')),
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  file_url TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tasks"
  ON tasks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tasks"
  ON tasks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tasks"
  ON tasks FOR UPDATE
  USING (auth.uid() = user_id);
```

### Create Auto-Profile Trigger

```sql
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE handle_new_user();
```

## Step 3: Enable Email Confirmations (Optional but Recommended)

1. In Supabase dashboard, go to **Authentication > Providers**
2. Click **Email** and enable it
3. Configure email templates if desired

## Step 4: Test the Portal

1. Go to your app at `http://localhost:3000`
2. Click "Client Login" in the navbar
3. Click "Sign up here" to create a new account
4. Fill in your email, company info, and password
5. Confirm your email (check spam folder)
6. Log in and submit a test campaign task

## Features

### Authentication
- Email/password registration
- Email confirmation required
- Session management with Supabase Auth
- Protected client dashboard

### Task Submission
Clients can submit campaigns with:
- Campaign title and description
- Target subreddits (comma-separated)
- Brand/product information
- Campaign goals
- Priority level (low, medium, high)

### Task Tracking
- View all submitted campaigns
- See real-time status updates (pending, in_progress, completed, on_hold)
- Track creation and last update timestamps
- Filter by status and priority

## File Structure

```
app/
  auth/
    login/page.tsx              # Login page
    sign-up/page.tsx            # Registration page
    sign-up-success/page.tsx     # Confirmation page
    callback/route.ts           # Email confirmation handler
    layout.tsx
  client/
    dashboard/page.tsx          # Main dashboard
    layout.tsx
components/
  client/
    task-submission-form.tsx    # Task submission form
    task-list.tsx               # Display submitted tasks
lib/
  supabase/
    client.ts                   # Browser Supabase client
    server.ts                   # Server-side Supabase client
    proxy.ts                    # Session proxy
```

## Troubleshooting

### Tasks not saving?
- Ensure RLS policies are created correctly
- Check that the user is logged in (has an active session)
- Verify the user's profile was created automatically

### Email not confirming?
- Check spam folder
- Ensure NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL is set to your app URL

### RLS policy errors?
- Make sure both profiles and tasks tables have RLS enabled
- Verify the trigger that creates profiles is working

## Admin Management

To view/update tasks as an admin, you'll need to create an admin panel. For now:

1. Go to Supabase dashboard
2. Click **Table Editor**
3. Select the **tasks** table
4. You can manually update status, add notes, etc.

## Next Steps

Consider adding:
- File upload functionality for campaign materials
- Admin dashboard to manage tasks
- Email notifications for task status changes
- Team member management
- Automated status updates
