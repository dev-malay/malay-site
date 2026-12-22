/** @type {import('tailwindcss').Config} */
const token = (name) =>
  `color-mix(in oklab, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Geist',
          '"Geist Fallback"',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          '"Geist Mono"',
          '"Geist Mono Fallback"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        muted: token('muted'),
        faint: token('faint'),
        line: token('line'),
        surface: token('surface'),
        chip: token('chip'),
        card: token('card'),
        btn: {
          DEFAULT: token('btn'),
          hover: token('btn-hover'),
          border: token('btn-border'),
        },
      },
    },
  },
  plugins: [],
};
