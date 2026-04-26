/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#020617",
        accent: "#f97316",
        skybrand: "#38bdf8",
        mint: "#34d399"
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 45px rgba(56, 189, 248, 0.18)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top left, rgba(56,189,248,0.18), transparent 35%), radial-gradient(circle at top right, rgba(249,115,22,0.18), transparent 32%), linear-gradient(180deg, #020617 0%, #0f172a 52%, #111827 100%)"
      }
    }
  },
  plugins: []
};
