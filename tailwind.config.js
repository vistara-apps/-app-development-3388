/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(210 30% 95%)',
        'accent': 'hsl(210 70% 50%)',
        'primary': 'hsl(210 40% 25%)',
        'surface': 'hsl(0 0% 100%)',
        'text-primary': 'hsl(210 25% 15%)',
        'text-secondary': 'hsl(210 20% 40%)',
        'dark-bg': '#0F0F23',
        'dark-surface': '#1A1A3A',
        'purple-accent': '#6366F1',
        'blue-accent': '#3B82F6',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'xl': '24px',
        'lg': '16px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px rgba(0,0,0,0.08)',
        'dark-card': '0 4px 12px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
}