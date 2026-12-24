/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        navy: '#0F1F3D',
        'navy-muted': '#1E3A5F',
        teal: {
          DEFAULT: '#0D9488',
          dark: '#0F766E',
          tint: '#F0FDFA',
          border: '#99F6E4',
        },
        amber: {
          DEFAULT: '#D97706',
          tint: '#FFFBEB',
          border: '#FDE68A',
        },
        crimson: {
          DEFAULT: '#DC2626',
          tint: '#FEF2F2',
          border: '#FECACA',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
