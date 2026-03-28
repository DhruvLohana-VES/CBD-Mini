import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#020617",
        foreground: "#f8fafc",
        cyan: {
          neon: "#22F0FF",
          glow: "#00F5FF",
        },
        navy: {
          dark: "#0B0F1A",
          deep: "#020617",
        },
        accent: {
          blue: "#3B82F6",
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'navy-gradient': 'linear-gradient(to bottom right, #0B0F1A, #020617)',
        'hero-glow': 'radial-gradient(circle at 50% 50%, rgba(34, 240, 255, 0.1) 0%, rgba(2, 6, 23, 0) 50%)',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(34, 240, 255, 0.5)',
        'glow-cyan-lg': '0 0 30px rgba(34, 240, 255, 0.7)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
