/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#08080c",
          900: "#0d0d14",
          800: "#13131c",
          700: "#1c1c28",
          600: "#252535",
        },
        gold: {
          400: "#ffd66b",
          500: "#f5b133",
          600: "#e89220",
          700: "#c4720d",
        },
      },
      fontFamily: {
        display: ['"Heebo"', "system-ui", "sans-serif"],
        body: ['"Assistant"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(245, 177, 51, 0.35)",
        card: "0 20px 50px -20px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "radial-gold":
          "radial-gradient(circle at 30% 20%, rgba(245,177,51,0.18), transparent 60%), radial-gradient(circle at 80% 70%, rgba(232,146,32,0.12), transparent 55%)",
      },
    },
  },
  plugins: [],
}
