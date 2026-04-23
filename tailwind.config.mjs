/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      // ── Brand colours extracted from Data_Engineer_Digital_Theme.png ──
      colors: {
        brand: {
          // Name text: "Ecclesia Morain"
          cyan:       '#4dd4e8',
          'cyan-dark':'#2abbd4',
          // "DATA SOLUTIONS" text
          purple:     '#9060c8',
          'purple-dark': '#6e3fa8',
          // Arrow / leaf accents
          green:      '#6bc98a',
          'green-dark':'#4aaf6e',
          // Secondary curved arrow
          periwinkle: '#8890e8',
          // Gear / decorative rose
          rose:       '#f4a0c0',
          // Background gradient anchors
          mint:       '#b8eef5',
          lavender:   '#e8c8f0',
          blush:      '#f4d0e0',
        },
        // Semantic tokens
        surface: {
          base:   '#ffffff',
          subtle: '#f7f4fc',
          muted:  '#ede8f8',
        },
        ink: {
          DEFAULT: '#1e1233',
          muted:   '#5a4e7a',
          faint:   '#9990b8',
        },
      },

      // ── Typography ──────────────────────────────────────────────────────
      fontFamily: {
        // Digital/pixel feel — matches the image's monospace heading style
        display: ['"Share Tech Mono"', '"Space Mono"', 'monospace'],
        // Clean, modern body
        body:    ['"DM Sans"', '"Outfit"', 'sans-serif'],
        mono:    ['"Share Tech Mono"', 'monospace'],
      },

      fontSize: {
        'display-xl': ['clamp(2.5rem, 5vw, 4rem)',   { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)',     { lineHeight: '1.08', letterSpacing: '0.02em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2rem)',   { lineHeight: '1.15' }],
        'body-lg':    ['1.125rem',                   { lineHeight: '1.7'  }],
        'body-md':    ['1rem',                       { lineHeight: '1.65' }],
        'body-sm':    ['0.875rem',                   { lineHeight: '1.6'  }],
        'label':      ['0.75rem',                    { lineHeight: '1.4', letterSpacing: '0.08em' }],
      },

      // ── Gradients ───────────────────────────────────────────────────────
      backgroundImage: {
        // Main page gradient — left-mint to right-blush as in the image
        'brand-gradient': 'linear-gradient(135deg, #b8eef5 0%, #e8c8f0 55%, #f4d0e0 100%)',
        // Subtle card gradient
        'card-gradient':  'linear-gradient(160deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.6) 100%)',
        // Cyan → purple — used on headings & CTAs
        'heading-gradient': 'linear-gradient(90deg, #4dd4e8 0%, #9060c8 100%)',
        // Green flow accent (matches the arrow in image)
        'flow-gradient':  'linear-gradient(90deg, #6bc98a 0%, #8890e8 100%)',
        // Sidebar panel
        'sidebar-gradient': 'linear-gradient(180deg, rgba(184,238,245,0.4) 0%, rgba(232,200,240,0.4) 100%)',
      },

      // ── Spacing / Border-radius ─────────────────────────────────────────
      borderRadius: {
        'brand': '1.25rem',
        'pill':  '9999px',
        'card':  '1rem',
      },

      // ── Shadows ─────────────────────────────────────────────────────────
      boxShadow: {
        'brand-sm':  '0 2px 12px rgba(144, 96, 200, 0.12)',
        'brand-md':  '0 6px 28px rgba(144, 96, 200, 0.18)',
        'brand-lg':  '0 16px 48px rgba(144, 96, 200, 0.22)',
        'cyan-glow': '0 0 20px rgba(77, 212, 232, 0.35)',
        'purple-glow':'0 0 20px rgba(144, 96, 200, 0.35)',
        'card':      '0 4px 24px rgba(30, 18, 51, 0.07)',
        'card-hover':'0 8px 40px rgba(30, 18, 51, 0.12)',
      },

      // ── Animation ───────────────────────────────────────────────────────
      keyframes: {
        'leaf-float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%':       { transform: 'translateY(-6px) rotate(5deg)' },
          '66%':       { transform: 'translateY(3px) rotate(-4deg)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 12px rgba(77, 212, 232, 0.25)' },
          '50%':       { boxShadow: '0 0 28px rgba(77, 212, 232, 0.55)' },
        },
      },
      animation: {
        'leaf-float': 'leaf-float 4s ease-in-out infinite',
        'shimmer':    'shimmer 3s linear infinite',
        'fade-up':    'fade-up 0.5s ease-out both',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
      },

      // ── Screens ─────────────────────────────────────────────────────────
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl':'1536px',
      },
    },
  },
  plugins: [
    // Typography plugin for rich blog prose
    // (@tailwindcss/typography — add to package.json)
  ],
};
