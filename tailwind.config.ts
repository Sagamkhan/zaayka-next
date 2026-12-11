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
        cream: 'var(--color-cream)',
        maroon: {
          DEFAULT: 'var(--color-maroon)',
          dark: '#601414',
          light: '#992626',
        },
        saffron: {
          DEFAULT: 'var(--color-saffron)',
          light: '#F59E0B',
          soft: '#FEF3C7',
        },
        charcoal: 'var(--color-charcoal)',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
