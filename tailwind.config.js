/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coretez: {
          navy: '#0B0F19',
          blue: '#2563EB',
          cyan: '#00D8F6',
          slate: '#64748B',
          mist: '#F8FAFC',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 2px 0 rgba(11, 15, 25, 0.04), 0 4px 16px -2px rgba(11, 15, 25, 0.04)',
        'card-hover': '0 10px 30px -8px rgba(37, 99, 235, 0.12), 0 4px 12px -4px rgba(11, 15, 25, 0.06)',
        'dropdown': '0 20px 45px -12px rgba(11, 15, 25, 0.12), 0 0 0 1px rgba(226, 232, 240, 0.9)',
      }
    },
  },
  plugins: [],
};
