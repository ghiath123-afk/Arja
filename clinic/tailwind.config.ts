import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6F1',
        sand: '#EFE6D8',
        linen: '#F3EDE2',
        terracotta: '#C96A4B',
        clay: '#A0543B',
        bark: '#3D2E24',
        mist: '#8C7B6E',
        hairline: '#D9CEBD',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'serif'],
      },
      letterSpacing: {
        editorial: '-0.02em',
      },
      maxWidth: {
        shell: '72rem',
      },
    },
  },
  plugins: [],
};

export default config;
