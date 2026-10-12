import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.05)',
      },
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9eaff',
          600: '#1769aa',
          700: '#10558f',
          800: '#104876',
          900: '#123e61',
        },
      },
    },
  },
  plugins: [],
};

export default config;
