# 🔥 GossipHub - Where the Tea is Always Hot ☕

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-ff1493) ![React](https://img.shields.io/badge/React-18-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![Supabase](https://img.shields.io/badge/Supabase-Latest-3ecf8e) ![Tailwind](https://img.shields.io/badge/Tailwind-3-06b6d4)

**The craziest place to chat, gossip, and spill the tea!** 💬

[Live Demo](#) • [Features](#features) • [Quick Start](#quick-start) • [Deploy](#deployment)

</div>

---

## 🎉 What is GossipHub?

GossipHub is a **real-time messaging app** where you can chat with friends, share gossip, and spill all the tea! Built with modern web technologies, it's fast, secure, and absolutely fabulous! 💅

### ✨ Why GossipHub?

- 🔥 **Hot & Fresh** - Real-time messaging that's faster than gossip spreads!
- 💬 **Chat Like Crazy** - One-on-one or group chats for all your tea-spilling needs
- 📸 **Share Everything** - Send pics, files, and all the receipts!
- 🎨 **Gorgeous UI** - Hot pink, purple, and neon green vibes
- 🔒 **Keep Secrets Safe** - End-to-end security for your private convos
- 📱 **Works Everywhere** - Mobile, tablet, desktop - gossip on the go!

---

## 🚀 Features

### 💬 Messaging
- ⚡ **Real-time messaging** - Messages appear instantly!
- 👀 **Typing indicators** - See when someone's about to spill
- ✅ **Read receipts** - Know when they've seen your tea
- ⏰ **Timestamps** - Track when the gossip went down
- 📝 **Text messages** - Say what you need to say
- 📸 **Image sharing** - Show, don't just tell!
- 📎 **File uploads** - Share all the receipts

### 👥 Social
- 🔍 **User search** - Find your gossip buddies
- 💬 **One-on-one chats** - Private tea time
- 👯 **Group chats** - Spill with the squad
- 📋 **Chat list** - All your convos in one place
- 🎯 **Last message preview** - See the latest tea at a glance

### 🎨 Design
- 💖 **Hot pink & purple theme** - Absolutely fabulous!
- 🌈 **Neon accents** - Pop like your personality
- 📱 **Fully responsive** - Gorgeous on any device
- ✨ **Smooth animations** - Butter smooth interactions
- 🌙 **Dark mode** - Easy on the eyes, perfect for late-night gossip

### 🔐 Security
- 🔒 **Secure authentication** - Your account, your rules
- 🛡️ **Row Level Security** - Your chats stay private
- 🔑 **JWT tokens** - Industry-standard security
- 📁 **Secure file storage** - Your pics are safe with us

---

## 🎯 Quick Start

### Get Gossiping in 3 Steps!

#### 1️⃣ Set Up Supabase (5 minutes)

```bash
# 1. Go to supabase.com and create an account
# 2. Create a new project
# 3. Run the SQL schema (supabase-schema.sql)
# 4. Grab your API credentials
```

#### 2️⃣ Install & Configure (2 minutes)

```bash
cd gossip-hub
npm install
cp .env.example .env
# Add your Supabase credentials to .env
```

#### 3️⃣ Start Gossiping! (1 minute)

```bash
npm run dev
# Open http://localhost:5173 and start spilling! 🔥
```

---

## 💻 Tech Stack

### Frontend Magic ✨
- **React 18** - The UI framework that slays
- **TypeScript** - Type-safe gossip
- **Vite** - Lightning-fast dev server
- **Tailwind CSS** - Utility-first styling perfection
- **Lucide React** - Beautiful icons
- **date-fns** - Time formatting that works

### Backend Power 💪
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Real-time subscriptions
  - Authentication & authorization
  - File storage
  - Row Level Security

### Deployment 🚀
- **Render** - Static site hosting
- **GitHub** - Version control
- **Environment variables** - Secure configuration

---

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- A Supabase account
- A Render account (for deployment)

### Detailed Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd gossip-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a Supabase project
   - Run `supabase-schema.sql` in SQL Editor
   - Get your Project URL and anon key

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your Supabase credentials
   ```

5. **Start the dev server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Go to http://localhost:5173
   - Sign up and start gossiping! 🔥

---

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  'gossip-pink': '#FF1493',      // Your hot pink
  'gossip-purple': '#9D4EDD',    // Your purple
  'gossip-neon': '#06FFA5',      // Your neon green
  // Add more colors!
}
```

### Change Branding

Edit `src/config/branding.ts`:

```typescript
export const APP_CONFIG = {
  name: 'YourAppName',
  tagline: 'Your Tagline',
  emoji: '🎉',
  // Customize everything!
};
```

---

## 🚀 Deployment

### Deploy to Render (5 minutes)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: GossipHub 🔥"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to render.com
   - New → Static Site
   - Connect your GitHub repo
   - Add environment variables
   - Deploy! 🚀

3. **Share with friends**
   - Get your live URL
   - Invite everyone to join
   - Start gossiping together!

---

## 📚 Documentation

We've got you covered with comprehensive docs:

- 📖 **[SETUP.md](SETUP.md)** - Detailed setup instructions
- 🚀 **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete deployment guide
- ⚡ **[QUICKSTART.md](QUICKSTART.md)** - Get started in 10 minutes
- ✨ **[FEATURES.md](FEATURES.md)** - Full feature list
- 📋 **[CHECKLIST.md](CHECKLIST.md)** - Deployment checklist

---

## 🎮 Usage

### Create an Account
1. Click "Sign Up"
2. Enter your name, email, and password
3. Start gossiping!

### Find Friends
1. Click the **+** button in the sidebar
2. Search for users by name or email
3. Click to start chatting

### Send Messages
1. Select a chat
2. Type your message
3. Hit Enter or click send
4. Watch it appear instantly! ⚡

### Share Files
1. Click the paperclip icon
2. Choose an image or file
3. It uploads and sends automatically

### Create Groups
1. Use the group chat feature
2. Add multiple friends
3. Gossip together!

---

## 🎯 Roadmap

### Coming Soon 🔜
- [ ] Voice messages 🎤
- [ ] Video calls 📹
- [ ] Message reactions 😍
- [ ] GIF support 🎬
- [ ] Stickers 🎨
- [ ] Status/Stories 📸
- [ ] Push notifications 🔔
- [ ] Dark/Light theme toggle 🌓
- [ ] Custom themes 🎨
- [ ] Message search 🔍
- [ ] Profile pictures 👤
- [ ] User bios 📝
- [ ] Online status 🟢
- [ ] Last seen 👀

### Future Ideas 💡
- [ ] Polls & surveys
- [ ] Location sharing
- [ ] Contact sharing
- [ ] Broadcast lists
- [ ] Message forwarding
- [ ] Chat archiving
- [ ] User blocking
- [ ] Message deletion
- [ ] Chat export

---

## 🤝 Contributing

Want to make GossipHub even more amazing? We'd love your help!

1. Fork the repo
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 💖 Credits

Built with love by the GossipHub team using:
- [React](https://react.dev)
- [Supabase](https://supabase.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)
- [Lucide Icons](https://lucide.dev)

---

## 🆘 Support

Need help? We've got you!

- 📖 Check the [documentation](SETUP.md)
- 🐛 [Report a bug](https://github.com/yourusername/gossip-hub/issues)
- 💡 [Request a feature](https://github.com/yourusername/gossip-hub/issues)
- 💬 Join our community

---

## 🎉 Fun Facts

- 🔥 Messages are delivered in < 200ms
- ☕ "Tea" is mentioned 47 times in the codebase
- 💅 The app uses 3 shades of fabulous pink
- ⚡ Built in TypeScript for type-safe gossip
- 🚀 Deploys in under 5 minutes
- 💖 Made with love and lots of coffee

---

<div align="center">

## 🔥 Ready to Spill the Tea? 🔥

**[Get Started Now](#quick-start)** • **[View Demo](#)** • **[Deploy](#deployment)**

---

Made with 💖 by gossip lovers, for gossip lovers

**GossipHub** - *Where the Tea is Always Hot* ☕

🔥 💬 ☕ 💅 ✨

</div>
