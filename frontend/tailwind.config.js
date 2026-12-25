/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: {
        // Default sm/md/lg/xl/2xl retained; add a very-large tier for FHD/2K/4K.
        '3xl': '1920px',
      },
      colors: {
        // Brand
        accent:         '#F26522',   // primary orange
        'accent-hover': '#D4541A',
        'accent-soft':  '#FFF3EC',   // orange tint surface
        'accent-ring':  '#FCE0D0',
        // WCAG AA tokens (AGX-020): small orange text on light surfaces, and
        // filled buttons/badges that carry white text.
        'accent-strong':     '#C2410C',   // 5.18:1 on white
        'accent-cta':        '#CC4A12',   // white text 4.61:1
        'accent-cta-hover':  '#A93B0B',
        danger:              '#B91C1C',   // 6.47:1 on white
        // Ink / dark (ADDEPTO-style near-black for dark sections + footer)
        ink:            '#12141A',
        'ink-800':      '#1A1D25',
        'ink-700':      '#242833',
        'ink-muted':    '#9AA3B2',   // muted text on dark
        // Text (light theme)
        heading:        '#12141A',   // black headings
        body:           '#4A5261',   // dark gray body
        'body-soft':    '#6B7280',
        // Surfaces
        surface:        '#FFFFFF',
        'surface-alt':  '#F3F5F8',   // cool mist, from the blue light in the hero video
        night:          '#0E1220',   // deep blue-black, video background
        whatsapp:       '#1FA855',   // channel colours: only inside product scenes
        call:           '#3B7BF6',
        'surface-2':    '#F1F3F6',
        line:           '#E7EAF0',   // hairline borders
        'line-dark':    '#252A35',   // borders on dark
      },
      fontFamily: {
        display: ['"Anek Latin"', 'system-ui', 'sans-serif'],
        body:    ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        mono:    ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],   // no mono face on this site; use tabular-nums for figures
      },
      fontSize: {
        // The ONLY heading sizes on the site. No text-[clamp(...)] in components.
        'hero':    ['clamp(2.75rem, 5.4vw, 6.25rem)', { lineHeight: '0.98', letterSpacing: '-0.025em', fontWeight: '600' }],
        'display': ['clamp(2.375rem, 4.4vw, 4.75rem)', { lineHeight: '1.02', letterSpacing: '-0.022em', fontWeight: '600' }],
        'h2':      ['clamp(1.875rem, 3.2vw, 3.25rem)', { lineHeight: '1.06', letterSpacing: '-0.018em', fontWeight: '600' }],
        'h3':      ['clamp(1.375rem, 1.7vw, 1.75rem)', { lineHeight: '1.18', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h4':      ['1.1875rem', { lineHeight: '1.3', letterSpacing: '-0.005em', fontWeight: '600' }],
        'lead':    ['clamp(1.125rem, 1.25vw, 1.375rem)', { lineHeight: '1.5' }],
        'copy':    ['1.0625rem', { lineHeight: '1.6' }],
        'caption': ['0.875rem', { lineHeight: '1.45' }],
        'eyebrow': ['0.875rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      maxWidth: {
        container: '1280px',
        wide:      '1440px',   // 2xl content width
        ultra:     '1600px',   // 3xl content width
      },
      spacing: {
        section: '90px',
      },
      borderRadius: {
        card: '14px',
        pill: '999px',
      },
      boxShadow: {
        card:       '0 1px 2px rgba(18,20,26,0.04), 0 8px 30px rgba(18,20,26,0.06)',
        'card-hover':'0 12px 44px rgba(18,20,26,0.12)',
        float:      '0 20px 60px rgba(18,20,26,0.16)',
        orange:     '0 10px 30px rgba(242,101,34,0.28)',
      },
      keyframes: {
        marquee:   { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'pulse-dot': { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
      },
      animation: {
        'marquee-slow': 'marquee 40s linear infinite',
        'marquee-fast': 'marquee 28s linear infinite',
        'fade-up':      'fade-up 0.6s ease forwards',
        'pulse-dot':    'pulse-dot 1.6s ease-in-out infinite',
        blink:          'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};
