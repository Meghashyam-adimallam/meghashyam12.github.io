/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  safelist: [
    // Dynamic accent classes (built from accentTokens + conditional template literals)
    "text-cyan-300", "text-teal-300", "text-sky-300", "text-rose-300", "text-amber-300", "text-pink-300",
    "text-cyan-200", "text-teal-200", "text-sky-200", "text-rose-200", "text-amber-200", "text-pink-200",
    "bg-cyan-400/30", "bg-teal-400/30", "bg-sky-400/30", "bg-rose-400/30", "bg-amber-400/30", "bg-pink-400/30",
    "bg-cyan-500/10", "bg-teal-500/10", "bg-sky-500/10", "bg-rose-500/10", "bg-amber-500/10", "bg-pink-500/10",
    "border-cyan-400/30", "border-teal-400/30", "border-sky-400/30", "border-rose-400/30", "border-amber-400/30", "border-pink-400/30",
    "from-cyan-400/40", "from-teal-400/40", "from-sky-400/40", "from-rose-400/40", "from-amber-400/40", "from-pink-400/40",
    "via-sky-400/30", "via-emerald-400/30", "via-blue-400/30", "via-orange-400/30", "via-rose-400/30",
    "to-teal-400/40", "to-sky-400/40", "to-cyan-400/40", "to-amber-400/40", "to-rose-400/40", "to-fuchsia-400/40",
    "via-cyan-900/30", "via-teal-900/30", "via-rose-900/30", "via-amber-900/30",
  ],
  theme: {
        extend: {
                borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)'
                },
                colors: {
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
                        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
                        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
                        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
                        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
                        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
                        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                },
                keyframes: {
                        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
                        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } }
                },
                animation: {
                        'accordion-down': 'accordion-down 0.2s ease-out',
                        'accordion-up': 'accordion-up 0.2s ease-out'
                }
        }
  },
  plugins: [require("tailwindcss-animate")],
};
