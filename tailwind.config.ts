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
        // Ralph Lauren inspired color palette
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
          950: '#001529', // Deep navy - signature RL color
        },
        cream: {
          50: '#fefefe',
          100: '#fcfcfc',
          200: '#f8f8f6',
          300: '#f5f4f0',
          400: '#efeee8',
          500: '#e8e6dd',
          600: '#d4cfc0',
          700: '#b8b0a0',
          800: '#988f7c',
          900: '#6d6555',
        },
        // Accent gold for subtle luxury touches
        gold: {
          50: '#fdfcf7',
          100: '#faf6e8',
          200: '#f4eac5',
          300: '#ecd898',
          400: '#e3c064',
          500: '#b8964f', // Muted gold
          600: '#9a7b42',
          700: '#7d6436',
          800: '#5f4d2a',
          900: '#40331c',
        },
      },
      fontFamily: {
        // Elegant serif fonts inspired by Ralph Lauren
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      letterSpacing: {
        'wider': '0.05em',
        'widest': '0.15em',
      },
    },
  },
  plugins: [],
}
export default config
