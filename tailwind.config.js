/**
 * @version v1.0.0
 * Tailwind CSS Configuration
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light theme colors
        light: {
          bg: '#ffffff',
          surface: '#f8fafc',
          border: '#e2e8f0',
          text: {
            primary: '#0f172a',
            secondary: '#475569',
            muted: '#64748b'
          },
          accent: '#3b82f6'
        },
        // Dark theme colors
        dark: {
          bg: '#000000',
          surface: '#111111',
          border: '#222222',
          text: {
            primary: '#ffffff',
            secondary: '#e5e5e5',
            muted: '#a3a3a3'
          },
          accent: '#3b82f6'
        }
      }
    },
  },
  plugins: [],
};