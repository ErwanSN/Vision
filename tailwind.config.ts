import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7fa',
          100: '#eaeef4',
          200: '#d0dbe6',
          300: '#a7bdd0',
          400: '#7899b5',
          500: '#587b9d',
          600: '#456283',
          700: '#38506b',
          800: '#31445a',
          900: '#2d3c4d',
          950: '#1e2733',
        },
        gold: {
          50: '#fdfcf7',
          100: '#faf6e8',
          200: '#f4eac5',
          300: '#ecd898',
          400: '#e3c064',
          500: '#daa520',
          600: '#c18b1a',
          700: '#a06d16',
          800: '#835818',
          900: '#6e4918',
          950: '#40270a',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
