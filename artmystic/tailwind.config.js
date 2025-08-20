/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* subtle white border */
        input: "var(--color-input)", /* elevated indigo surface */
        ring: "var(--color-ring)", /* mystical indigo */
        background: "var(--color-background)", /* cosmic navy */
        foreground: "var(--color-foreground)", /* pure white with cool tint */
        primary: {
          DEFAULT: "var(--color-primary)", /* mystical indigo */
          foreground: "var(--color-primary-foreground)", /* pure white with cool tint */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* complementary violet */
          foreground: "var(--color-secondary-foreground)", /* pure white with cool tint */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* clear red */
          foreground: "var(--color-destructive-foreground)", /* pure white with cool tint */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* very subtle white */
          foreground: "var(--color-muted-foreground)", /* soft gray */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* golden amber */
          foreground: "var(--color-accent-foreground)", /* cosmic navy */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* elevated indigo surface */
          foreground: "var(--color-popover-foreground)", /* pure white with cool tint */
        },
        card: {
          DEFAULT: "var(--color-card)", /* elevated indigo surface */
          foreground: "var(--color-card-foreground)", /* pure white with cool tint */
        },
        success: {
          DEFAULT: "var(--color-success)", /* emerald green */
          foreground: "var(--color-success-foreground)", /* pure white with cool tint */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* golden amber */
          foreground: "var(--color-warning-foreground)", /* cosmic navy */
        },
        error: {
          DEFAULT: "var(--color-error)", /* clear red */
          foreground: "var(--color-error-foreground)", /* pure white with cool tint */
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        'heading': ['Cinzel', 'serif'], /* elegant serif with classical proportions */
        'body': ['Inter', 'sans-serif'], /* modern sans-serif optimized for digital reading */
        'caption': ['Source Sans Pro', 'sans-serif'], /* clean neutral typeface */
        'mono': ['JetBrains Mono', 'monospace'], /* monospace for precise alignment */
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-10px) rotate(120deg)' },
          '66%': { transform: 'translateY(5px) rotate(240deg)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
        glow: "glow 3s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
      },
      boxShadow: {
        'magical': '0 0 20px rgba(99, 102, 241, 0.15)',
        'elevation': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'cosmic': '0 8px 32px rgba(99, 102, 241, 0.12)',
      },
      backdropBlur: {
        'magical': '10px',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}