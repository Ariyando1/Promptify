/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'sans-serif'],
      },
      colors: {
        brand: {
          deep: '#0F172A',         // سورمه‌ای تیره
          violet: '#9333EA',       // بنفش درخشان اصلی
          'violet-hover': '#7E22CE',
          light: '#FAF5FF',        // بنفش روشن تگ‌ها
          cardBg: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}