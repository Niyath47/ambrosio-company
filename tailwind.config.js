/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        amb: {
          paper: '#F6F7F6',
          'paper-2': '#ECEFEE',
          ink: '#131A22',
          deep: '#0E151C',
          slate: '#55626E',
          line: '#D9DEDB',
          volt: '#F2B705',
          'volt-dark': '#C99300',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { shell: '1240px' },
    },
  },
  plugins: [],
}
