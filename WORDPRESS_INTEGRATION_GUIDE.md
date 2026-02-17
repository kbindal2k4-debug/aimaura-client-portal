# Integrate Client Portal with WordPress.com

Once your portal is deployed to Vercel, link it from your WordPress.com site so clients can easily access it.

## Option 1: Add Button to Homepage (Recommended)

### Step 1: Edit Homepage
1. Log in to WordPress.com dashboard
2. Go to Pages → Home
3. Click "Edit" (use block editor)

### Step 2: Add Button Block
1. Click "+" to add new block
2. Search for "Button" block
3. Type button text: `Client Portal`
4. Add button URL:
   - If custom domain: `https://clients.aimaura.com`
   - If using Vercel default: `https://aimaura-client-portal.vercel.app`

### Step 3: Style the Button (Optional)
- Make it prominent (larger, contrasting color)
- Consider adding to hero section
- Save and publish

---

## Option 2: Create Client Portal Page

### Step 1: Create New Page
1. Pages → Add New
2. Title: "Client Portal"
3. Slug: `/client-portal`

### Step 2: Add Content
Add this text with a button:

```
Welcome to the AimAura Client Portal

Existing clients: Log in to submit your Reddit marketing campaigns, 
track progress, and manage your tasks.

[LOGIN BUTTON → https://clients.aimaura.com]

New to AimAura?
Contact us to get started with your Reddit marketing strategy.
```

### Step 3: Publish
- Set as draft or publish
- Add to navigation menu (see below)

---

## Option 3: Add to Navigation Menu

### Step 1: Go to Menus
1. Customize → Menus
2. Create new menu or edit existing

### Step 2: Add Menu Item
1. Click "Add Items"
2. Type: "Client Login" or "Client Portal"
3. URL: `https://clients.aimaura.com` (your Vercel URL)

### Step 3: Position in Menu
- Drag to desired position (usually bottom or separate)
- Make it visible in header menu

### Step 4: Save
- Publish menu changes

---

## Option 4: Add Login Box to Sidebar (Advanced)

### Step 1: Create Custom HTML Block
1. Edit any page
2. Add "Custom HTML" block
3. Paste this code:

```html
<div style="background: #0f172a; padding: 20px; border-radius: 8px; margin: 20px 0;">
  <h3 style="color: #00d9d9; margin-top: 0;">Client Portal</h3>
  <p style="color: #e2e8f0;">Access your Reddit marketing tasks and track progress.</p>
  <a href="https://clients.aimaura.com" style="display: inline-block; background: #00d9d9; color: #0f172a; padding: 10px 20px; border-radius: 5px; text-decoration: none; font-weight: bold;">
    Login to Portal
  </a>
</div>
```

Replace `https://clients.aimaura.com` with your actual Vercel URL.

---

## Option 5: Redirect WordPress /portal Path (Advanced)

### What it does:
Makes `yoursite.com/portal` redirect to the Vercel portal

### Step 1: Create a Page
1. New page titled "Portal"
2. Slug: `/portal`
3. Don't publish yet

### Step 2: Add Redirect Code
1. Edit page in HTML view
2. Add this:

```html
<script>
  window.location.href = "https://clients.aimaura.com";
</script>

<p>Redirecting to client portal...</p>
```

3. Publish

Now when someone visits `yoursite.com/portal`, they're redirected to Vercel.

---

## Testing Integration

### Test from WordPress
1. Visit your WordPress.com site
2. Click the "Client Portal" button/link
3. Verify it opens the Vercel portal
4. Try logging in

### Test Portal Functionality
1. Create test account
2. Verify email confirmation works
3. Submit a test task
4. Check Supabase dashboard - task should appear in `tasks` table

---

## Adding Portal Link to Different Locations

### In Header/Navigation
- Customize → Menus → Add menu item

### In Footer
- Customize → Footer Widgets → Add custom HTML block

### In Sidebar
- Customize → Sidebar Widgets → Add custom HTML block

### In Hero Section
- Edit Home page → Add button block

### In Contact Page
- Add link: "Or login to existing portal here"

---

## Customization Ideas

### Option A: Simple Link
```
[Client Portal Login](https://clients.aimaura.com)
```

### Option B: Call-to-Action Button
Add prominent button in header/hero:
- Color: Match your brand (teal/cyan)
- Text: "Login" or "Client Dashboard"
- Position: Top right of navigation

### Option C: Embedded Card
Create a card block with:
- Icon (login icon)
- Headline: "Client Portal"
- Description: "Submit and track your tasks"
- Button linking to portal

### Option D: Dropdown Menu
In WordPress menu:
- Main: "Account"
  - Submenu: "Client Login"
  - Submenu: "Contact Support"

---

## Security Notes

- Portal link is public (anyone can try to log in, but only with valid credentials)
- Email verification is required before access
- Supabase RLS ensures users only see their own tasks
- HTTPS/TLS encryption on both WordPress.com and Vercel

---

## Updating Portal Link Later

If you need to change the URL (e.g., from default Vercel URL to custom domain):

1. Go to every place you added the link:
   - Navigation menu
   - Pages
   - Sidebar widgets
   - Footer

2. Update URL in each location

3. Test each link

**Tip:** Document where you added the link so it's easy to update later

---

## What Clients Will See

### When they visit the link:
1. Portal homepage with login/signup
2. Login page to access dashboard
3. Dashboard with "My Tasks" and "Submit New Task"
4. Task submission form for Reddit campaigns
5. Task list showing status and progress

---

## Monitoring

### Check if portal is accessible:
1. From WordPress site, click the link
2. Should load Vercel portal
3. Verify no 404 errors
4. Try logging in

### Monitor in Vercel:
- Dashboard → Analytics
- Check for errors or slow loads
- Verify deployments are successful

---

## Next Steps

1. Deploy to Vercel (see VERCEL_DEPLOYMENT_GUIDE.md)
2. Add link to WordPress (this guide)
3. Test the flow
4. Tell clients about the portal
5. Monitor usage in Vercel/Supabase dashboards

---

You're all set! Your clients can now access the portal from your WordPress site. 🚀
