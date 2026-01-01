import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f08b94",
        secondary: "#f6c66b",
        background: "#f7f4f2",
        "card-bg": "#ffffff",
        "text-main": "#333333",
        "text-muted": "#777777",
        footer: "#efebe7",
      },
      borderRadius: {
        'card': '16px',
        'btn': '999px',
      },
      fontFamily: {
        vazir: ['var(--font-vazirmatn)'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
};
export default config;
