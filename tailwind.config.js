/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          darkblue: '#202a35',
          blue: '#243154',
          green: '#c4e0ab',
        },
        secondary: {
          blue: '#6C91C2',
          lightblue: '#C3C9E9',
          lightgrey: '#efefef',
          grey: '#A6A6A6',
        },
        tertiary: {
          red: '#EE4266',
        },
        white : '#ffffff',
        black : '#000000',
      },
      backgroundImage: {
        'blue-gradient': 'linear-gradient(90deg, #202a35 0%, #243154 100%)',
      },
      borderImage: {
        'blue-gradient': 'linear-gradient(90deg, #202a35 0%, #243154 100%)',
      },
    },
  },
  plugins: [],
};
