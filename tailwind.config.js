/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ground: "var(--ground)",
        soft: "var(--soft)",
        faint: "var(--faint)",
      },
      fontFamily: {
        sans: ["Madefor", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
