import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        nexia: {
          primary: '#6E56CF',
          secondary: '#0EA5E9',
          dark: '#0B1020',
          light: '#F8FAFC'
        }
      }
    },
  },
  plugins: [],
} satisfies Config
