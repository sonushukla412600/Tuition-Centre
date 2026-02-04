/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        spin360: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },

        slideRightToLeft: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },

        // ✅ FIXED zoom animation
        zoomOut: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        spin360: 'spin360 5s linear infinite',
        slideRightToLeft: 'slideRightToLeft 1.5s ease-out forwards',
        zoomOut: 'zoomOut 1.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}
