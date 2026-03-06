/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6B21A8", // Purple
        "primary-light": "#9333EA",
        "background-light": "#FFFFFF",
        "background-dark": "#050505",
        "surface-dark": "rgba(255, 255, 255, 0.03)",
        "surface-dark-hover": "rgba(255, 255, 255, 0.08)",
        "border-dark": "rgba(255, 255, 255, 0.1)",
        "accent-blue": "#3B82F6",
        "accent-red": "#EF4444",
        "accent-orange": "#F97316",
        "accent-magenta": "#D946EF",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "1rem",
        xl: "1.5rem",
        "2xl": "2rem",
        full: "9999px",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(circle at 50% 50%, rgba(107, 33, 168, 0.5) 0%, rgba(0, 0, 0, 0) 60%)",
        "hero-glow-light": "radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.3) 0%, rgba(255, 255, 255, 0) 60%)",
        "card-gradient": "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        morph: "morph 12s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "spin-reverse": "spin-reverse 25s linear infinite",
        "particle-float": "particle-float 15s linear infinite",
        "pulse-border": "pulse-border 3s ease-in-out infinite",
        "check-bounce": "check-bounce 2s infinite",
        "draw-line": "draw-line 3s ease-out forwards",
        "glow-line": "glow-line 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(5deg)" },
        },
        morph: {
          "0%, 100%": { borderRadius: "45% 55% 65% 35%/55% 45% 60% 40%" },
          "33%": { borderRadius: "65% 35% 45% 55%/45% 65% 35% 55%" },
          "66%": { borderRadius: "35% 65% 55% 45%/55% 35% 65% 45%" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: 0.6, transform: "scale(1)" },
          "50%": { opacity: 0.9, transform: "scale(1.05)" },
        },
        "spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        "particle-float": {
          "0%": { transform: "translateY(0) scale(1)", opacity: 0 },
          "20%": { opacity: 1 },
          "80%": { opacity: 1 },
          "100%": { transform: "translateY(-100px) scale(0)", opacity: 0 },
        },
        "pulse-border": {
          "0%, 100%": { borderColor: "rgba(239, 68, 68, 0.2)", boxShadow: "0 0 10px rgba(239, 68, 68, 0)" },
          "50%": { borderColor: "rgba(239, 68, 68, 0.6)", boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)" },
        },
        "check-bounce": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.2)" },
        },
        "draw-line": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        "glow-line": {
          "0%": { filter: "drop-shadow(0 0 5px rgba(147, 51, 234, 0.5))" },
          "100%": { filter: "drop-shadow(0 0 15px rgba(147, 51, 234, 0.9))" },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ],
}
