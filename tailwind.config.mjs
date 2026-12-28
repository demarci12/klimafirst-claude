/** @type {import('tailwindcss').Config} */
// A gyári kék/narancs/szürke skálát az új arculat színeire képezzük le,
// így az aloldalak meglévő osztályai is az új palettát használják.
const neutral = {
  50: '#f3f4f5', 100: '#eceef0', 200: '#e3e5e8', 300: '#d0d4d8', 400: '#737a82',
  500: '#60666d', 600: '#60666d', 700: '#3d434a', 800: '#2a2f34', 900: '#1d2125', 950: '#1e2226',
};

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    fontWeight: { normal: '400', medium: '500', semibold: '500', bold: '500', extrabold: '500' },
    extend: {
      colors: {
        ink: '#1d2125',
        muted: '#60666d',
        mist: '#aaafb5',
        ember: { DEFAULT: '#d03a10', dark: '#b02e0a' },
        gray: neutral,
        slate: neutral,
        blue: {
          50: '#f3f4f5', 100: '#eceef0', 200: '#e3e5e8', 300: '#aaafb5', 400: '#8a9199', 500: '#d03a10',
          600: '#d03a10', 700: '#d03a10', 800: '#2a2f34', 900: '#1d2125', 950: '#1e2226',
        },
        orange: {
          50: '#fcf1ec', 100: '#f9ddd2', 200: '#f4c3b2', 300: '#f0a58c', 400: '#eb4a1e',
          500: '#d03a10', 600: '#b02e0a', 700: '#8f2508',
        },
      },
      borderRadius: { lg: '10px', xl: '14px', '2xl': '20px', '3xl': '28px' },
      boxShadow: { sm: 'none', DEFAULT: 'none', md: 'none', lg: 'none', xl: 'none', '2xl': 'none', card: 'none' },
      fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'] },
    },
  },
  plugins: [],
};
