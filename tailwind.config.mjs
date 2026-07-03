/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        coal: "#0B0B0D",
        ink: "#151518",
        bone: "#F5F1E8",
        barberRed: "#C1121F",
        barberBlue: "#1D4ED8",
        brass: "#C9A227",
      },
      fontFamily: {
        display: ['"Cinzel"', "serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        premium: "0 20px 70px rgba(0, 0, 0, 0.4)",
        glow: "0 0 30px rgba(193, 18, 31, 0.22)",
      },
      backgroundImage: {
        pole: "repeating-linear-gradient(135deg, #C1121F 0 14px, #F5F1E8 14px 28px, #1D4ED8 28px 42px, #F5F1E8 42px 56px)",
      },
    },
  },
  plugins: [],
};
