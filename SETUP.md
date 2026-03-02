# Setup Guide for WhatsApp Clone

This guide will walk you through setting up the WhatsApp Clone application from scratch.

## Table of Contents
1. [Supabase Setup](#supabase-setup)
2. [Local Development Setup](#local-development-setup)
3. [Render Deployment](#render-deployment)
4. [Testing the Application](#testing-the-application)

## Supabase Setup

### Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" or "New Project"
3. Sign in with GitHub (recommended) or email
4. Click "New Project"
5. Fill in the project details:
   - **Name**: whatsapp-clone (or any name you prefer)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose the closest region to your users
   - **Pricing Plan**: Free tier is sufficient for development
6. Click "Create new project"
7. Wait 2-3 minutes for the project to be provisioned

### Step 2: Run the Database Schema

1. In your Supabase dashboard, click on the **SQL Editor** in the left sidebar
2. Click "New query"
3. Open the `supabase-schema.sql` file from the project
4. Copy all the SQL code
5. Paste it into the SQL Editor
6. Click "Run" or press Ctrl+Enter
7. You should see "Success. No rows returned" - this is correct!

### Step 3: Verify Tables Were Created

1. Click on **Table Editor** in the left sidebar
2. You should see these tables:
   - `users`
   - `chats`
   - `chat_participants`
   - `messages`
3. If you see all four tables, the schema was created successfully!

### Step 4: Configure Storage

1. Click on **Storage** in the left sidebar
2. You should see a bucket named `chat-files`
3. If not, create it manually:
   - Click "New bucket"
   - Name: `chat-files`
   - Public bucket: Yes
   - Click "Create bucket"

### Step 5: Get Your API Credentials

1. Click on **Settings** (gear icon) in the left sidebar
2. Click on **API** in the settings menu
3. You'll see two important values:
   - **Project URL**: Something like `https://xxxxx.supabase.co`
   - **anon/public key**: A long string starting with `eyJ...`
4. Copy both values - you'll need them in the next step

### Step 6: Configure Authentication

1. Click on **Authentication** in the left sidebar
2. Click on **Providers**
3. Make sure **Email** provider is enabled
4. For development, disable email confirmation:
   - Go to **Authentication** > **Settings**
   - Find "Enable email confirmations"
   - Toggle it OFF for development (turn it ON for production)
5. Click "Save"

## Local Development Setup

### Step 1: Install Dependencies

```bash
cd whatsapp-clone
npm install
```

### Step 2: Configure Environment Variables

1. Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. Replace the values with the ones you copied from Supabase

### Step 3: Start the Development Server

```bash
npm run dev
```

The app should now be running at `http://localhost:5173`

### Step 4: Test the Application

1. Open `http://localhost:5173` in your browser
2. Click "Sign Up"
3. Create a test account:
   - Full Name: Test User
   - Email: test@example.com
   - Password: password123
4. Click "Sign Up"
5. You should be logged in and see the chat interface!

## Render Deployment

### Step 1: Prepare Your Code

1. Make sure all your code is committed to Git:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Push to GitHub:
   ```bash
   git remote add origin https://github.com/yourusername/whatsapp-clone.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Create a Render Account

1. Go to [https://render.com](https://render.com)
2. Click "Get Started for Free"
3. Sign up with GitHub (recommended)
4. Authorize Render to access your repositories

### Step 3: Deploy to Render

1. Click "New +" in the top right
2. Select "Static Site"
3. Connect your GitHub repository:
   - Find and select your `whatsapp-clone` repository
   - Click "Connect"
4. Render will auto-detect the `render.yaml` configuration
5. Configure the deployment:
   - **Name**: whatsapp-clone (or any name)
   - **Branch**: main
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
6. Click "Advanced" to add environment variables:
   - Click "Add Environment Variable"
   - Key: `VITE_SUPABASE_URL`
   - Value: Your Supabase URL
   - Click "Add Environment Variable" again
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: Your Supabase anon key
7. Click "Create Static Site"

### Step 4: Wait for Deployment

1. Render will start building your app
2. This usually takes 2-5 minutes
3. Once complete, you'll see "Your site is live" with a URL
4. Click the URL to view your deployed app!

### Step 5: Configure Custom Domain (Optional)

1. In your Render dashboard, click on your site
2. Go to "Settings"
3. Scroll to "Custom Domains"
4. Click "Add Custom Domain"
5. Follow the instructions to configure your DNS

## Testing the Application

### Create Multiple Test Users

To test the chat functionality, you need at least 2 users:

1. **User 1**:
   - Email: user1@example.com
   - Password: password123
   - Name: Alice

2. **User 2**:
   - Email: user2@example.com
   - Password: password123
   - Name: Bob

### Create a Chat Between Users

Since the UI doesn't have a "New Chat" button yet, you can create chats using the Supabase SQL Editor:

```sql
-- Get user IDs first
SELECT id, full_name, email FROM users;

-- Create a new chat
INSERT INTO chats (is_group, name) VALUES (false, NULL);

-- Get the chat ID
SELECT id FROM chats ORDER BY created_at DESC LIMIT 1;

-- Add participants (replace with actual user IDs and chat ID)
INSERT INTO chat_participants (chat_id, user_id) VALUES
  ('chat-id-here', 'user1-id-here'),
  ('chat-id-here', 'user2-id-here');
```

Or you can add a "New Chat" feature to the UI (see the Enhancement section below).

### Test Real-time Features

1. Open the app in two different browsers (or one normal + one incognito)
2. Log in as User 1 in the first browser
3. Log in as User 2 in the second browser
4. Send a message from User 1
5. You should see it appear instantly in User 2's chat!
6. Try typing - you should see the typing indicator

## Enhancements

### Add a "New Chat" Button

You can add a button to create new chats. Here's a simple implementation:

1. Add a button to the Sidebar component
2. Create a modal to search for users
3. Call the `createChat` function from ChatContext

Example code for a simple user search:

```typescript
// In Sidebar.tsx
const [showNewChat, setShowNewChat] = useState(false);
const [users, setUsers] = useState<User[]>([]);

const searchUsers = async (query: string) => {
  const { data } = await supabase
    .from('users')
    .select('*')
    .ilike('full_name', `%${query}%`)
    .neq('id', user?.id);
  
  if (data) setUsers(data);
};

// Add this button in the UI
<button onClick={() => setShowNewChat(true)}>
  New Chat
</button>
```

## Troubleshooting

### "Invalid API key" error
- Double-check your `.env` file
- Make sure you're using the **anon/public** key, not the service_role key
- Restart the dev server after changing `.env`

### Messages not appearing
- Check the browser console for errors
- Verify Realtime is enabled in Supabase
- Make sure you're subscribed to the correct chat

### Can't sign up
- Check if email confirmation is disabled in Supabase Auth settings
- Look for errors in the browser console
- Verify the database schema was created correctly

### Deployment fails on Render
- Check the build logs for errors
- Verify environment variables are set correctly
- Make sure `package.json` has the correct build script

## Next Steps

Now that your app is set up, you can:

1. Customize the UI colors and styling
2. Add more features (see README.md roadmap)
3. Invite friends to test it
4. Set up a custom domain
5. Enable email confirmations for production
6. Add analytics
7. Implement push notifications

## Support

If you run into issues:
1. Check the browser console for errors
2. Review the Supabase logs
3. Check the Render deployment logs
4. Refer to the main README.md
5. Check Supabase documentation: https://supabase.com/docs

Happy coding! 🚀
