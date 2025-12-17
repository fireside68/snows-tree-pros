export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      // Include default colors
      inherit: 'inherit',
      current: 'currentColor',
      transparent: 'transparent',
      black: '#000',
      white: '#fff',
      // Your custom colors
      'old-gold': '#D3BC8D',
      'saints-black': '#101820',
      'lsu-purple': '#47167C',
      'lsu-gold': '#FDD023',
      'tulane-green': '#006747',
      'nola-white': '#FDFDFD',
    },
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'ken-burns': 'ken-burns 7s ease-out forwards',
        'float-fleur': 'float-fleur 4s ease-in-out infinite',
      },
      backgroundImage: {
        'nola-gold': 'linear-gradient(135deg, #FDD023 0%, #D3BC8D 100%)',
      }
    },
  },
  plugins: [],
}