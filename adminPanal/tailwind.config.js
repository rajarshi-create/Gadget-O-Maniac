/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy': '#0A0E27',
        'dark-slate': '#1A1F3A',
        'muted-gray': '#94A3B8',
        'off-white': '#F1F5F9',
        'border-gray': '#2D3748',
        'muted-blue': '#4F46E5',
        'darker-blue': '#4338CA',
        'accent-purple': '#8B5CF6',
        'accent-pink': '#EC4899',
        'accent-cyan': '#06B6D4',
        'accent-emerald': '#10B981',
        'accent-orange': '#F97316',
        'gradient-start': '#1A1F3A',
        'gradient-mid': '#2D1B69',
        'gradient-end': '#0F172A',
      },
      fontFamily: {
        'sans': ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #0A0E27 0%, #1A1F3A 35%, #2D1B69 65%, #0F172A 100%)',
        'gradient-card': 'linear-gradient(135deg, #1A1F3A 0%, #2D1B69 100%)',
        'gradient-button': 'linear-gradient(135deg, #4F46E5 0%, #8B5CF6 50%, #EC4899 100%)',
        'gradient-accent': 'linear-gradient(135deg, #06B6D4 0%, #10B981 100%)',
      },
    },
  },
  plugins: [],
}