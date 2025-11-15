/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0D0D0D",
        panel: "#111111",
        cream: "#F7F3EF",
        muted: "#B8B6B3",
        gold: "#C7A76C",
        gold2: "#E0C98D"
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
}
