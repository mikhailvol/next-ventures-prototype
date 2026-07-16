import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  prefix: '',
  theme: {
    container: { center: true, padding: '2rem', screens: { '2xl': '1400px' } },
    extend: {
      colors: {
      "primary": "rgb(var(--primary) / <alpha-value>)",
      "on-primary": "rgb(var(--on-primary) / <alpha-value>)",
      "accent": "rgb(var(--accent) / <alpha-value>)",
      "on-accent": "rgb(var(--on-accent) / <alpha-value>)",
      "hairline": "rgb(var(--hairline) / <alpha-value>)",
      "pill-border": "rgb(var(--pill-border) / <alpha-value>)"
},
      backgroundColor: {
      "canvas": "rgb(var(--bg-canvas) / <alpha-value>)",
      "subtle": "rgb(var(--bg-subtle) / <alpha-value>)",
      "panel": "rgb(var(--bg-panel) / <alpha-value>)",
      "cream": "rgb(var(--bg-cream) / <alpha-value>)",
      "inverse": "rgb(var(--bg-inverse) / <alpha-value>)"
},
      textColor: {
      "default": "rgb(var(--fg-default) / <alpha-value>)",
      "muted": "rgb(var(--fg-muted) / <alpha-value>)",
      "strong": "rgb(var(--fg-strong) / <alpha-value>)",
      "accent": "rgb(var(--fg-accent) / <alpha-value>)",
      "cream-fg": "rgb(var(--fg-cream-fg) / <alpha-value>)",
      "on-inverse": "rgb(var(--fg-on-inverse) / <alpha-value>)"
},
      borderColor: {
      "default": "rgb(var(--border-default) / <alpha-value>)",
      "DEFAULT": "rgb(var(--border-default) / <alpha-value>)",
      "subtle": "rgb(var(--border-subtle) / <alpha-value>)",
      "strong": "rgb(var(--border-strong) / <alpha-value>)",
      "cream-line": "rgb(var(--border-cream-line) / <alpha-value>)"
},
      borderRadius: { lg: 'var(--radius)', md: 'calc(var(--radius) - 2px)', sm: 'calc(var(--radius) - 4px)' },
      opacity: Object.fromEntries(Array.from({ length: 101 }, (_, i) => [String(i), (i / 100).toFixed(2)])),
      keyframes: { 'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } }, 'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } } },
      animation: { 'accordion-down': 'accordion-down 0.2s ease-out', 'accordion-up': 'accordion-up 0.2s ease-out' },
    },
  },
  plugins: [
    function ({ addBase, addUtilities }: { addBase: (b: Record<string, Record<string, string>>) => void; addUtilities: (u: Record<string, Record<string, Record<string, string>>>) => void; }) {
      addBase({
        ":root": {
                "--primary": "232 230 227",
                "--on-primary": "20 20 20",
                "--accent": "255 81 0",
                "--on-accent": "255 255 255",
                "--hairline": "42 42 42",
                "--pill-border": "110 110 110",
                "--bg-canvas": "20 20 20",
                "--bg-subtle": "26 26 26",
                "--bg-panel": "30 30 30",
                "--bg-cream": "241 236 233",
                "--bg-inverse": "232 230 227",
                "--fg-default": "232 230 227",
                "--fg-muted": "136 136 136",
                "--fg-strong": "255 255 255",
                "--fg-accent": "255 81 0",
                "--fg-cream-fg": "46 46 46",
                "--fg-on-inverse": "20 20 20",
                "--border-default": "42 42 42",
                "--border-subtle": "34 34 34",
                "--border-strong": "110 110 110",
                "--border-cream-line": "216 210 205",
                "--font-body": "\"Inter\"",
                "--font-heading": "\"Geist\""
        },
        "body": {
                "fontFamily": "var(--font-body)",
                "background": "rgb(var(--bg-canvas))",
                "color": "rgb(var(--fg-default))"
        },
        "p, li, blockquote": {
                "textWrap": "pretty"
        },
        "h1": {
                "fontFamily": "var(--font-heading)",
                "textWrap": "balance"
        },
        "h2": {
                "fontFamily": "var(--font-heading)",
                "textWrap": "balance"
        },
        "h3": {
                "fontFamily": "var(--font-heading)",
                "textWrap": "balance"
        },
        "h4": {
                "fontFamily": "var(--font-heading)",
                "textWrap": "balance"
        },
        "h5": {
                "fontFamily": "var(--font-heading)",
                "textWrap": "balance"
        },
        "h6": {
                "fontFamily": "var(--font-heading)",
                "textWrap": "balance"
        }
});
      addUtilities({
        "@media (max-width: 767px)": {
                "body": {
                        "fontSize": "16px",
                        "fontWeight": "400",
                        "lineHeight": "1.6"
                },
                "h1": {
                        "fontSize": "36px",
                        "fontWeight": "500",
                        "lineHeight": "1.4"
                },
                "h2": {
                        "fontSize": "28px",
                        "fontWeight": "500",
                        "lineHeight": "1.48"
                },
                "h3": {
                        "fontSize": "22px",
                        "fontWeight": "500",
                        "lineHeight": "1.54"
                },
                "h4": {
                        "fontSize": "20px",
                        "fontWeight": "500",
                        "lineHeight": "1.56"
                },
                "h5": {
                        "fontSize": "18px",
                        "fontWeight": "500",
                        "lineHeight": "1.58"
                },
                "h6": {
                        "fontSize": "16px",
                        "fontWeight": "500",
                        "lineHeight": "1.6"
                },
                ".palette-body": {
                        "fontSize": "16px",
                        "fontWeight": "400",
                        "lineHeight": "1.6"
                },
                ".palette-h1": {
                        "fontSize": "36px",
                        "fontWeight": "500",
                        "lineHeight": "1.4"
                },
                ".palette-h2": {
                        "fontSize": "28px",
                        "fontWeight": "500",
                        "lineHeight": "1.48"
                },
                ".palette-h3": {
                        "fontSize": "22px",
                        "fontWeight": "500",
                        "lineHeight": "1.54"
                },
                ".palette-h4": {
                        "fontSize": "20px",
                        "fontWeight": "500",
                        "lineHeight": "1.56"
                },
                ".palette-h5": {
                        "fontSize": "18px",
                        "fontWeight": "500",
                        "lineHeight": "1.58"
                },
                ".palette-h6": {
                        "fontSize": "16px",
                        "fontWeight": "500",
                        "lineHeight": "1.6"
                },
                ".palette-title": {
                        "fontSize": "40px",
                        "fontWeight": "500",
                        "lineHeight": "1.36"
                },
                ".palette-large-text": {
                        "fontSize": "18px",
                        "fontWeight": "400",
                        "lineHeight": "1.58"
                },
                ".palette-small-text": {
                        "fontSize": "13px",
                        "fontWeight": "400",
                        "lineHeight": "1.63"
                }
        },
        "@media (min-width: 768px) and (max-width: 1023px)": {
                "body": {
                        "fontSize": "16px",
                        "fontWeight": "400",
                        "lineHeight": "1.6"
                },
                "h1": {
                        "fontSize": "48px",
                        "fontWeight": "500",
                        "lineHeight": "1.28"
                },
                "h2": {
                        "fontSize": "34px",
                        "fontWeight": "500",
                        "lineHeight": "1.42"
                },
                "h3": {
                        "fontSize": "26px",
                        "fontWeight": "500",
                        "lineHeight": "1.5"
                },
                "h4": {
                        "fontSize": "22px",
                        "fontWeight": "500",
                        "lineHeight": "1.54"
                },
                "h5": {
                        "fontSize": "19px",
                        "fontWeight": "500",
                        "lineHeight": "1.57"
                },
                "h6": {
                        "fontSize": "17px",
                        "fontWeight": "500",
                        "lineHeight": "1.59"
                },
                ".palette-body": {
                        "fontSize": "16px",
                        "fontWeight": "400",
                        "lineHeight": "1.6"
                },
                ".palette-h1": {
                        "fontSize": "48px",
                        "fontWeight": "500",
                        "lineHeight": "1.28"
                },
                ".palette-h2": {
                        "fontSize": "34px",
                        "fontWeight": "500",
                        "lineHeight": "1.42"
                },
                ".palette-h3": {
                        "fontSize": "26px",
                        "fontWeight": "500",
                        "lineHeight": "1.5"
                },
                ".palette-h4": {
                        "fontSize": "22px",
                        "fontWeight": "500",
                        "lineHeight": "1.54"
                },
                ".palette-h5": {
                        "fontSize": "19px",
                        "fontWeight": "500",
                        "lineHeight": "1.57"
                },
                ".palette-h6": {
                        "fontSize": "17px",
                        "fontWeight": "500",
                        "lineHeight": "1.59"
                },
                ".palette-title": {
                        "fontSize": "60px",
                        "fontWeight": "500",
                        "lineHeight": "1.16"
                },
                ".palette-large-text": {
                        "fontSize": "18px",
                        "fontWeight": "400",
                        "lineHeight": "1.58"
                },
                ".palette-small-text": {
                        "fontSize": "13px",
                        "fontWeight": "400",
                        "lineHeight": "1.63"
                }
        },
        "@media (min-width: 1024px)": {
                "body": {
                        "fontSize": "16px",
                        "fontWeight": "400",
                        "lineHeight": "1.6"
                },
                "h1": {
                        "fontSize": "64px",
                        "fontWeight": "500",
                        "lineHeight": "1.12"
                },
                "h2": {
                        "fontSize": "42px",
                        "fontWeight": "500",
                        "lineHeight": "1.34"
                },
                "h3": {
                        "fontSize": "30px",
                        "fontWeight": "500",
                        "lineHeight": "1.46"
                },
                "h4": {
                        "fontSize": "24px",
                        "fontWeight": "500",
                        "lineHeight": "1.52"
                },
                "h5": {
                        "fontSize": "20px",
                        "fontWeight": "500",
                        "lineHeight": "1.56"
                },
                "h6": {
                        "fontSize": "18px",
                        "fontWeight": "500",
                        "lineHeight": "1.58"
                },
                ".palette-body": {
                        "fontSize": "16px",
                        "fontWeight": "400",
                        "lineHeight": "1.6"
                },
                ".palette-h1": {
                        "fontSize": "64px",
                        "fontWeight": "500",
                        "lineHeight": "1.12"
                },
                ".palette-h2": {
                        "fontSize": "42px",
                        "fontWeight": "500",
                        "lineHeight": "1.34"
                },
                ".palette-h3": {
                        "fontSize": "30px",
                        "fontWeight": "500",
                        "lineHeight": "1.46"
                },
                ".palette-h4": {
                        "fontSize": "24px",
                        "fontWeight": "500",
                        "lineHeight": "1.52"
                },
                ".palette-h5": {
                        "fontSize": "20px",
                        "fontWeight": "500",
                        "lineHeight": "1.56"
                },
                ".palette-h6": {
                        "fontSize": "18px",
                        "fontWeight": "500",
                        "lineHeight": "1.58"
                },
                ".palette-title": {
                        "fontSize": "84px",
                        "fontWeight": "500",
                        "lineHeight": "0.92"
                },
                ".palette-large-text": {
                        "fontSize": "20px",
                        "fontWeight": "400",
                        "lineHeight": "1.56"
                },
                ".palette-small-text": {
                        "fontSize": "13px",
                        "fontWeight": "400",
                        "lineHeight": "1.63"
                }
        }
});
    },
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('@tailwindcss/typography'),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('tailwindcss-animate'),
  ],
} satisfies Config;
