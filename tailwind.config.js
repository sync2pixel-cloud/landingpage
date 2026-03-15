/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out',
        fadeInUp: 'fadeInUp 0.8s ease-out',
        fadeInDown: 'fadeInDown 0.8s ease-out',
        float: 'float 8s ease-in-out infinite',
        'float-delayed': 'floatDelayed 8s ease-in-out infinite',
        scaleIn: 'scaleIn 0.6s ease-out',
        slideInLeft: 'slideInLeft 0.8s ease-out',
        slideInRight: 'slideInRight 0.8s ease-out',
        pulseGlow: 'pulseGlow 2s ease-in-out infinite',
        gradientShift: 'gradientShift 3s ease infinite',
      },
    },
  },
  plugins: [],
};