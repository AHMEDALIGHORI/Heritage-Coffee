/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#cf1736",
        "background-light": "#f8f6f6",
        "background-dark": "#1a1515",
        "paper-dark": "#211618",
        "paper": "#231e1e",
        "parchment": "#f4ecd8",
        "ink": "#2c1810",
        "accent-gold": "#d4a373",
        "sepia-overlay": "rgba(66, 48, 30, 0.4)",

        // Shop specific colors
        "shop-primary": "#f2b90d",
        "shop-bg-light": "#f8f8f5",
        "shop-bg-dark": "#221e10",
        "shop-text-main": "#181611",
        "shop-text-subtle": "#6b665c",

        // History specific colors
        "paper-texture": "#e8e0d5",
        "history-gold": "#d4af37",

        // Brewing Guide specific colors
        "guide-accent": "#C6A15B",

        // Chemex Guide specific colors
        "chemex-primary": "#d46211",
        "chemex-bg-light": "#f8f7f6",
        "chemex-bg-dark": "#221810",

        // Product Details specific colors
        "heritage-brown": "#3e3221",
        "heritage-cream": "#f5f3f0",
        "heritage-text": "#181611",
        "heritage-muted": "#8a8060",

        // Shopping Bag specific colors
        "coffee-brown": "#4a3b32",
        "paper-texture-light": "#fdfbf7",

        // Checkout specific colors
        "text-dark": "#181611",
        "text-muted": "#8a8060",
        "border-color": "#e6e3db",

        // Confirmation specific colors
        "confirmation-paper-dark": "#2a261c",
        "paper-border": "#3e3828",

        // Contact specific colors
        "contact-bg-dark": "#211114",
        "contact-paper-dark": "#2a1d20",
        "gold-muted": "#d4af37",
      },
      fontFamily: {
        "display": ["Newsreader", "serif"],
        "body": ["Noto Sans", "sans-serif"],
        "sans": ["Noto Sans", "sans-serif"],
      },
      borderRadius: { "DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "2xl": "1rem", "full": "9999px" },
      backgroundImage: {
        'grain': "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.05%22/%3E%3C/svg%3E')",
        'stardust': "url('https://www.transparenttextures.com/patterns/stardust.png')",
        'parchment-pattern': "url('https://www.transparenttextures.com/patterns/cream-paper.png')",
        'vintage-paper': "url('https://www.transparenttextures.com/patterns/aged-paper.png')",
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out',
        'slide-in': 'slideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
