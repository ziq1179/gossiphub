# Quick Start Guide

Get your WhatsApp Clone up and running in 10 minutes!

## 🚀 Fast Track Setup

### 1. Install Dependencies (1 min)

```bash
cd whatsapp-clone
npm install
```

### 2. Set Up Supabase (3 min)

1. Go to [supabase.com](https://supabase.com) and create account
2. Create new project (wait 2-3 minutes)
3. Go to SQL Editor and run `supabase-schema.sql`
4. Go to Settings → API and copy:
   - Project URL
   - anon/public key

### 3. Configure Environment (1 min)

```bash
# Copy example env file
cp .env.example .env

# Edit .env and paste your Supabase credentials
VITE_SUPABASE_URL=your_url_here
VITE_SUPABASE_ANON_KEY=your_key_here
```

### 4. Run the App (1 min)

```bash
npm run dev
```

Open http://localhost:5173 🎉

### 5. Create Test Users (2 min)

Open two browser windows (one normal, one incognito):

**Window 1:**
- Click "Sign Up"
- Name: Alice
- Email: alice@test.com
- Password: password123

**Window 2:**
- Click "Sign Up"  
- Name: Bob
- Email: bob@test.com
- Password: password123

### 6. Start Chatting (2 min)

In Alice's window:
1. Click the "+" button (top right)
2. Search for "Bob"
3. Click on Bob to start chat
4. Send a message

Watch it appear instantly in Bob's window! ⚡

## 🎯 What You Get

- ✅ Real-time messaging
- ✅ User authentication
- ✅ File sharing
- ✅ Typing indicators
- ✅ Read receipts
- ✅ Group chats support
- ✅ Responsive design

## 📱 Test on Mobile

1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Update Vite config to allow network access:
   ```bash
   npm run dev -- --host
   ```
3. Open `http://your-ip:5173` on your phone

## 🚢 Deploy to Production

### Option 1: Render (Recommended)

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main

# Then:
# 1. Go to render.com
# 2. New → Static Site
# 3. Connect GitHub repo
# 4. Add environment variables
# 5. Deploy!
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

### Option 2: Vercel

```bash
npm install -g vercel
vercel
# Follow prompts and add environment variables
```

### Option 3: Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
# Add environment variables in Netlify dashboard
```

## 🛠️ Common Issues

### "Invalid API key" error
- Check your `.env` file
- Make sure you copied the **anon** key, not service_role
- Restart dev server: `Ctrl+C` then `npm run dev`

### Messages not appearing
- Check browser console for errors
- Verify Supabase Realtime is enabled
- Try refreshing the page

### Can't create chat
- Make sure both users are signed up
- Check Supabase logs for errors
- Verify RLS policies are set up correctly

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Check [SETUP.md](SETUP.md) for detailed setup guide
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Customize colors in `tailwind.config.js`
- Add your own features!

## 💡 Pro Tips

1. **Use React DevTools** to inspect component state
2. **Check Supabase Dashboard** to view real-time data
3. **Monitor Network Tab** to see real-time subscriptions
4. **Use Multiple Browsers** to test real-time features
5. **Check Console** for helpful debug messages

## 🎨 Customization Ideas

- Change color scheme in `tailwind.config.js`
- Add emoji picker for messages
- Implement voice messages
- Add video call feature
- Create custom themes
- Add message reactions
- Implement stories/status

## 📞 Need Help?

1. Check the troubleshooting section above
2. Review [SETUP.md](SETUP.md) for detailed instructions
3. Check Supabase docs: https://supabase.com/docs
4. Open an issue on GitHub

---

Happy coding! 🚀 Built with ❤️ using React, TypeScript, Supabase & Tailwind CSS
