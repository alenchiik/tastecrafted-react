/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ochre: {
          500: "#D19A12",
          600: "#B8840F",
        },
      },
      boxShadow: {
        card: "0 8px 20px rgba(0,0,0,0.06)",
      },
      borderRadius: {
        xl: "14px",
      },
    },
  },
  plugins: [],
};