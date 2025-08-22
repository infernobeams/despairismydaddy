/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Deep true red colors
        red: {
          DEFAULT: "hsl(0 100% 45%)", // Deep true red
          50: "hsl(0 100% 95%)",
          100: "hsl(0 100% 90%)",
          200: "hsl(0 100% 80%)",
          300: "hsl(0 100% 70%)",
          400: "hsl(0 100% 55%)",
          500: "hsl(0 100% 45%)",
          600: "hsl(0 100% 35%)",
          700: "hsl(0 100% 25%)",
          800: "hsl(0 100% 15%)",
          900: "hsl(0 100% 8%)",
        },
        crimson: {
          DEFAULT: "hsl(348 100% 40%)", // Deep crimson
          50: "hsl(348 100% 95%)",
          100: "hsl(348 100% 90%)",
          200: "hsl(348 100% 80%)",
          300: "hsl(348 100% 70%)",
          400: "hsl(348 100% 55%)",
          500: "hsl(348 100% 40%)",
          600: "hsl(348 100% 30%)",
          700: "hsl(348 100% 20%)",
          800: "hsl(348 100% 12%)",
          900: "hsl(348 100% 6%)",
        },
        blood: {
          DEFAULT: "hsl(0 100% 25%)", // Blood red
          50: "hsl(0 100% 95%)",
          100: "hsl(0 100% 90%)",
          200: "hsl(0 100% 80%)",
          300: "hsl(0 100% 60%)",
          400: "hsl(0 100% 40%)",
          500: "hsl(0 100% 25%)",
          600: "hsl(0 100% 20%)",
          700: "hsl(0 100% 15%)",
          800: "hsl(0 100% 10%)",
          900: "hsl(0 100% 5%)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "crimson-glow": {
          "0%, 100%": {
            "background-position": "0% 50%",
            filter: "drop-shadow(0 0 20px hsl(0 100% 45% / 0.4))",
          },
          "50%": {
            "background-position": "100% 50%",
            filter: "drop-shadow(0 0 40px hsl(0 100% 45% / 0.8))",
          },
        },
        "blood-pulse": {
          "0%, 100%": {
            "box-shadow": "0 0 20px hsl(0 100% 25% / 0.3)",
          },
          "50%": {
            "box-shadow": "0 0 40px hsl(0 100% 25% / 0.6)",
          },
        },
        "glow-pulse": {
          "0%, 100%": {
            "box-shadow": "0 0 20px hsl(0 100% 45% / 0.2)",
          },
          "50%": {
            "box-shadow": "0 0 40px hsl(0 100% 45% / 0.4)",
          },
        },
        "border-pulse": {
          "0%, 100%": {
            "border-color": "hsl(0 100% 45% / 0.2)",
          },
          "50%": {
            "border-color": "hsl(0 100% 45% / 0.4)",
          },
        },
        "fade-in-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "crimson-glow": "crimson-glow 3s ease-in-out infinite, crimson-pulse 2s ease-in-out infinite alternate",
        "blood-pulse": "blood-pulse 3s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "border-pulse": "border-pulse 4s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.8s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
