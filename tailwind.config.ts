import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030014",
        primary: "#7000ff",
        secondary: "#c084fc",
        accent: "#4c1d95",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "purple-glow": "radial-gradient(circle at 50% 50%, rgba(112, 0, 255, 0.15), transparent 50%)",
      },
    },
  },
  plugins: [],
};
export default config;
