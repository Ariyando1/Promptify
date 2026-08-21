/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#0F172A',         // سورمه‌ای تیره هیرو
          violet: '#9333EA',       // بنفش درخشان اصلی (Bright Purple)
          'violet-hover': '#7E22CE',
          light: '#FAF5FF',        // بنفش بسیار روشن برای تگ‌ها
          cardBg: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}