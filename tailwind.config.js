/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hud: {
          dark: '#07080A',
          card: '#0E1017',
          panel: '#151821',
          border: '#252A38',
          subtle: '#3A4256',
          muted: '#8A95A5',
        },
        crimson: {
          500: '#E63946',
          600: '#D62839',
           glowing: '#FF2A3B',
          bright: '#FF1E30',
        },
        tactical: {
          green: '#10B981',
          gold: '#F59E0B',
          cyan: '#06B6D4',
          gunmetal: '#262A36',
          amber: '#F59E0B'
        }
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'],
        display: ['"Chakra Petch"', '"Rajdhani"', 'sans-serif'],
        tactical: ['"Rajdhani"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'scanline': 'scanline 8s linear infinite',
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 1, filter: 'drop-shadow(0 0 10px rgba(230, 57, 70, 0.8))' },
          '50%': { opacity: 0.7, filter: 'drop-shadow(0 0 2px rgba(230, 57, 70, 0.3))' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      },
      boxShadow: {
        'hud-red': '0 0 25px -5px rgba(230, 57, 70, 0.5), inset 0 0 15px rgba(230, 57, 70, 0.2)',
        'hud-green': '0 0 20px -5px rgba(16, 185, 129, 0.4)',
        'hud-card': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      }
    },
  },
  plugins: [],
}
