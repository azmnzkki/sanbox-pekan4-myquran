import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // Semua file di folder src
    "./components/**/*.{js,ts,jsx,tsx}", // Kalau ada folder components di luar src
    "./pages/**/*.{js,ts,jsx,tsx}", // Kalau pakai Next.js dan folder pages
    "./app/**/*.{js,ts,jsx,tsx}", // Kalau pakai Next.js App Router
  ],
  theme: {
    extend: {
        theme: {
  extend: {
    colors: {
      primary: "#4CAF50",
      secondary: "#FFC107",
    },
    fontFamily: {
      sans: ["Inter", "sans-serif"],
    },
  },
},

    },
  },
  plugins: [],
};

export default config;
