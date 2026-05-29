/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/data/**/*.{js,ts}"
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: "#020617"
        },
        accent: "#60a5fa"
      },
      boxShadow: {
        soft: "0 20px 50px rgba(15, 23, 42, 0.18)"
      }
    }
  },
  plugins: []
}
