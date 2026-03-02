/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // GossipHub Brand Colors 🔥
        'gossip-pink': '#FF1493',
        'gossip-pink-dark': '#C71585',
        'gossip-purple': '#9D4EDD',
        'gossip-purple-dark': '#7B2CBF',
        'gossip-neon': '#06FFA5',
        'gossip-neon-dark': '#00D97E',
        'gossip-bg': '#0D0221',
        'gossip-bg-light': '#1A0B2E',
        'gossip-panel': '#16003B',
        'gossip-hover': '#2D1B4E',
        // Keep old names for compatibility
        'wa-green': '#FF1493',
        'wa-green-dark': '#C71585',
        'wa-teal': '#9D4EDD',
        'wa-teal-dark': '#7B2CBF',
        'wa-bg': '#0D0221',
        'wa-bg-light': '#1A0B2E',
        'wa-panel': '#16003B',
        'wa-hover': '#2D1B4E',
      },
    },
  },
  plugins: [],
}
