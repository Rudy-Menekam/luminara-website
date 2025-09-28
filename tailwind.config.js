/** @type {import('tailwindcss').Config} */
export default {
  content: [
     "./src/**/*.{js,ts,jsx,tsx,html}", // Vite will scan these files for classes
  ],
  theme: {
    extend: {
      keyframes: {
"animation": {
    "fade-in-down": "fade-in-down 0.6s ease-in-out"
  },
  "fade-in-down": {
    "0%": {
      "opacity": "0",
      "transform": "translateY(-20px)"
    },
    "100%": {
      "opacity": "1",
      "transform": "translateY(0)"
    }
  }
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        brandBlue: '#2B59DC',
      },
    },
  },
  plugins: [],
};
