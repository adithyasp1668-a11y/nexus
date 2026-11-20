/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        command: {
          950: '#0a0d14',
          900: '#0f1422',
          850: '#141b2d',
          800: '#1a2238',
          700: '#263352',
          600: '#34456e',
          500: '#4a6096',
        },
        priority: {
          p0: '#ef4444', // Critical Red
          p1: '#f97316', // High Orange
          p2: '#eab308', // Medium Yellow
          p3: '#3b82f6', // Low Blue
        },
        status: {
          reported: '#94a3b8',
          verifying: '#f59e0b',
          verified: '#3b82f6',
          dispatched: '#8b5cf6',
          resolved: '#10b981',
          closed: '#64748b'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
