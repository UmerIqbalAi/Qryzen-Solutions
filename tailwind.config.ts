import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#0EA5E9',
        'brand-green': '#10B981',
        'brand-green-light': '#34D399',
        'dark': '#000000',
        'dark-900': '#0a0a0a',
        'dark-800': '#111111',
        'dark-700': '#1a1a1a',
        'dark-600': '#222222',
        'gray-400': '#9CA3AF',
        'gray-300': '#D1D5DB',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'dark-gradient': 'linear-gradient(180deg, #000000 0%, #0a0a0a 50%, #141414 100%)',
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'rotate-slow': 'rotate-slow 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-30px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'rotate-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      boxShadow: {
        'cyan-glow': '0 0 40px rgba(0, 217, 255, 0.6)',
        'purple-glow': '0 0 40px rgba(180, 75, 255, 0.6)',
        'pink-glow': '0 0 40px rgba(255, 0, 107, 0.6)',
      },
    },
  },
  plugins: [],
};

export default config;
