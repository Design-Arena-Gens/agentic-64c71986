/**********************
 * TailwindCSS Config  *
 **********************/
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#ff3b8d",
          dark: "#0a0a0a",
          light: "#fff0f6",
        },
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 59, 141, 0.35)",
      },
      backgroundImage: {
        'hero-grid':
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
      },
      backgroundSize: {
        'hero-grid': '24px 24px',
      },
    },
  },
  plugins: [],
};
