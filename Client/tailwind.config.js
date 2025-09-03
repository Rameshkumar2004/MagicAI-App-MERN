/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Adjust paths based on your project structure
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5044E5",
        "primary-dull": "#44ae7c",
      },
    },
  },
  plugins: [],
};
