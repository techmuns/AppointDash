/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10233f",
        slate: {
          25: "#f8fafc",
          50: "#f5f7fb",
          100: "#e8edf5",
          200: "#d6deea",
          300: "#b4c1d3",
          400: "#7b8aa0",
          500: "#5e6b81",
          600: "#46536a",
          700: "#334158",
          800: "#253247",
          900: "#192539"
        },
        brand: {
          navy: "#153255",
          blue: "#2f6fec",
          teal: "#0f8b8d",
          emerald: "#1f8f6a",
          amber: "#c5882f",
          rose: "#c85973"
        }
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        panel: "0 18px 45px rgba(15, 23, 42, 0.08)",
        soft: "0 10px 30px rgba(15, 23, 42, 0.06)"
      },
      backgroundImage: {
        hero:
          "radial-gradient(circle at top left, rgba(47,111,236,0.16), transparent 35%), radial-gradient(circle at 85% 12%, rgba(15,139,141,0.14), transparent 28%), linear-gradient(180deg, #f8fafc 0%, #eef3f8 100%)"
      }
    },
  },
  plugins: [],
};
