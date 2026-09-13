/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary colors
        'leg-navy': '#003B73',
        'leg-teal': '#00A6A6',
        
        // Supporting colors
        'leg-blue-dark': '#0B4F8A',
        'leg-slate-900': '#0F172A',
        'leg-slate-700': '#334155',
        'leg-slate-500': '#64748B',
        'leg-slate-200': '#E2E8F0',
        'leg-slate-50': '#F8FAFC',
        'leg-white': '#FFFFFF',

        // Status colors
        'leg-success': '#16A34A',
        'leg-warning': '#F59E0B',
        'leg-danger': '#DC2626',
        'leg-info': '#2563EB',

        // Keeping previous variables if used by components, but mapping to new scheme or existing palette
        'surface-container-low': '#F8FAFC',
        'surface-container-lowest': '#FFFFFF',
        'surface-container': '#E2E8F0',
        'on-surface': '#0F172A',
        'on-surface-variant': '#64748B',
        'primary-container': '#00A6A6',
        'on-primary': '#FFFFFF',
        'outline-variant': '#E2E8F0',
        'outline': '#64748B',
        'error': '#DC2626',
        'error-container': '#fee2e2',
        'on-error': '#FFFFFF',
      },
      borderRadius: {
        'lg': '14px',
        'xl': '20px',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.05)',
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))',
      }
    },
  },
  plugins: [],
}
