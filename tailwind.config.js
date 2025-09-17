/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0 0% 98%)',
        accent: 'hsl(140 60% 55%)',
        primary: 'hsl(220 80% 50%)',
        surface: 'hsl(0 0% 100%)',
        textPrimary: 'hsl(220 15% 15%)',
        textSecondary: 'hsl(0 0% 40%)',
      },
      borderRadius: {
        'lg': '18px',
        'md': '12px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.16)',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
    },
  },
  plugins: [],
}