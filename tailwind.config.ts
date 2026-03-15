import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#0F060E',
        zinc: {
          950: '#1D0118',
          900: '#260220',
          800: '#3D0433',
          700: '#520545',
          600: '#6C075C',
          500: '#D991BA',
          400: 'rgba(217, 145, 186, 0.1)',
          300: '#E5AAC9',
          200: '#EFBDD7',
          100: '#FFF1F2',
        },
        pink: {
          500: '#D991BA',
          400: '#E5AAC9',
          300: '#EFBDD7',
          200: '#F7D7E8',
        }
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      borderWidth: {
        '0.5': '0.5px',
      }
    }
  },
  plugins: [],
};
export default config;
