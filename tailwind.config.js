/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        panel: '#16232E',
        'panel-deep': '#0E1720',
        'panel-line': '#26364308',
        brass: '#E8A33D',
        'brass-soft': '#F2C878',
        frost: '#5EC8D8',
        warn: '#D9695B',
        cream: '#F2EFE6',
        'cream-soft': '#B9C2C9',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
