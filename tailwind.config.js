/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./js/**/*.{js,ts}",
    "./navigation.html",
    "./**/*.html",
    "./referenzen/**/*.html",
    "./leistungen/**/*.html",
  ],
  theme: {
    extend: {
      // Palette aus DESIGN.md (Tinte/Koralle). Hell/Dunkel-Paare: x / dark-x
      colors: {
        'ink': '#242f4d',
        'ink-hover': '#364569',
        'night': '#171f35',
        'coral': '#f15256',
        'orange': '#ff9b58',
        'coral-text': '#ab343d',
        'coral-soft': '#ff9f8d',
        'coral-soft-hover': '#ffc0aa',
        'periwinkle': '#8d9bd9',
        'node-text': '#ffbf9a',
        'paper': '#fffcf9',
        'surface': '#ffffff',
        'warm': '#f8efeb',
        'line': '#eaddd7',
        'muted': '#526079',
        'dark-heading': '#fff9f5',
        'dark-accent-text': '#ff9f92',
        'dark-muted': '#c6cddd',
        'dark-warm': '#1e2841',
        'dark-line': '#414b65',
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
        // Startseite: Onest für Überschriften und Fließtext
        text: ['Onest', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      animation: {
        'infinite-scroll': 'infinite-scroll 30s linear infinite',
        'ticker': 'infinite-scroll 22s linear infinite',
        'float': 'float 5s ease-in-out infinite',
      },
      keyframes: {
        'infinite-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      }
    },
  },
  plugins: [],
}
