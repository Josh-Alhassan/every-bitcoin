import { fontFamily } from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{html,js,svelte,ts}',
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', ...fontFamily.sans],
        nunito: ['Nunito', ...fontFamily.sans],
      },
      colors: {
        primary: '#0745FF',
        primaryLight: '#7d9dff',
        primaryLighter: '#F2F6FF',
        secondary: '#FFC107',
        background: '#f6f6f6',
      }
    },
  },
  plugins: [],
}

