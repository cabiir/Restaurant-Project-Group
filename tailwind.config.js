/** @type {import('tailwindcss').Config} */
export default {
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
      extend: {
      colors: {
        primary: {
          dark: '#2c3e50',
          accent: '#e74c3c',
          light: '#f9f9f9',
        },
        text: {
          dark: '#333',
          light: '#7f8c8d',
        }
      }
    },
  },
  plugins: [],
}

