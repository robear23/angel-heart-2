/** @type {import('tailwindcss').Config} */
// Design identity extracted from https://hype-tattoo.com/
// Generated: 2026-07-30 — Aesthetic: Bold (cinematic editorial)
// Awwwards Honorable Mention 2025 (avg 7.28) — BeforeAfter
//
// DEFINING CHARACTERISTIC: type and spacing are fluid vw units. The raw vw
// values below are faithful to the source. `*-clamp` variants are provided
// because pure vw has no floor or ceiling — the source only gets away with it
// by shipping a separate mobile.css below 1024px.
//
// Source has no dark mode; darkMode: 'class' lets you opt into the inversion
// documented in DESIGN.md.

module.exports = {
  content: ['./src/**/*.{html,js,jsx,ts,tsx,vue,svelte}'],
  darkMode: 'class',

  theme: {
    extend: {

      colors: {
        primary: {
          DEFAULT: '#00D0D2', // electric cyan — a LINE, never a fill
          dark:    '#00A4A6',
          light:   '#4FE4E5',
        },
        secondary: {
          DEFAULT: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#000000',
        },
        neutral: {
          50:  '#F9F9F9',
          100: '#F5F5F5',
          200: '#E1E1E1', // also the photographic cyclorama grey
          300: '#C9C9C9',
          400: '#A3A3A3',
          500: '#767676',
          600: '#545454',
          700: '#3A3A3A',
          800: '#1A1A1A',
          900: '#000000',
        },
        success: '#16A34A',
        warning: '#D97706',
        error: {
          DEFAULT: '#E74C3C',
          bg:      '#FFE6E6',
        },
        info: {
          DEFAULT: '#3498DB',
          dark:    '#2980B9',
        },
        surface: {
          DEFAULT: '#FFFFFF', // LIGHT-ground site
          raised:  '#F9F9F9',
          muted:   '#E1E1E1',
          inverse: '#000000',
          overlay: '#1A1A1A',
        },
      },

      fontFamily: {
        heading: ['Druk Cyr', 'Anton', 'Arial Narrow', 'sans-serif'],
        body:    ['Mona-Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono:    ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },

      fontSize: {
        // Faithful fluid vw scale (as extracted)
        '2xs': ['0.6vw',  { lineHeight: '1.5',  letterSpacing: '0.1em' }],
        xs:    ['0.8vw',  { lineHeight: '1.5',  letterSpacing: '0.04em' }],
        sm:    ['0.93vw', { lineHeight: '1.5',  letterSpacing: '0' }],
        base:  ['1.04vw', { lineHeight: '1.5',  letterSpacing: '0' }],
        md:    ['1.2vw',  { lineHeight: '1.5',  letterSpacing: '0' }],
        lg:    ['1.5vw',  { lineHeight: '1.5',  letterSpacing: '0' }],
        xl:    ['1.8vw',  { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        '2xl': ['2.2vw',  { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        '3xl': ['2.9vw',  { lineHeight: '1.0',  letterSpacing: '-0.02em' }],
        '4xl': ['3.4vw',  { lineHeight: '1.0',  letterSpacing: '-0.02em' }],
        '5xl': ['10.3vw', { lineHeight: '0.85', letterSpacing: '-0.02em' }],
        '6xl': ['14.5vw', { lineHeight: '0.85', letterSpacing: '-0.02em' }],
        '7xl': ['16.2vw', { lineHeight: '0.85', letterSpacing: '-0.02em' }],
        '8xl': ['27vw',   { lineHeight: '0.85', letterSpacing: '-0.02em' }],

        // Fixed — form controls must not scale
        'fixed-form': ['16px', { lineHeight: '1.5' }],

        // Safer clamp() variants — use these if not shipping a separate mobile.css
        'base-clamp': ['clamp(0.9375rem, 1.04vw, 1.125rem)', { lineHeight: '1.5' }],
        '4xl-clamp':  ['clamp(2rem, 3.4vw, 3.5rem)',         { lineHeight: '1.0' }],
        '6xl-clamp':  ['clamp(3rem, 14.5vw, 14rem)',         { lineHeight: '0.85' }],
      },

      fontWeight: {
        light:  '300',
        normal: '400',
        medium: '500', // Druk Cyr Medium
        bold:   '700', // Druk Cyr Bold / Mona Sans Bold
        heavy:  '800', // Druk Cyr Heavy
        super:  '900', // Druk Cyr Super — the hero weight
      },

      letterSpacing: {
        tight:  '-0.02em',
        snug:   '-0.01em',
        normal: '0em',
        wide:   '0.04em',
        wider:  '0.1em',
      },

      lineHeight: {
        display: '0.85',
        tight:   '1.0',
        snug:    '1.25',
        normal:  '1.5',
        relaxed: '1.7',
      },

      spacing: {
        // Fluid
        'fluid-1':  '0.5vw',
        'fluid-2':  '1.04vw', // standard grid gap
        'fluid-3':  '2vw',
        'fluid-4':  '3vw',
        'fluid-6':  '6vw',    // section margin-bottom
        'fluid-10': '10vw',
        // Fixed — controls that must not scale
        1:  '4px',
        2:  '8px',
        3:  '12px',
        4:  '16px',
        6:  '24px',
        8:  '32px',
        12: '48px',
        16: '64px',
        24: '96px',
      },

      borderRadius: {
        none: '0',    // DOMINANT — enforced with !important in source
        sm:   '5px',
        md:   '10px',
        full: '100%', // badges, rotating menu glyph, avatars
      },

      boxShadow: {
        none:  'none', // depth is scale, overlap and blend modes
        sm:    '0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10)',
        md:    '0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10)',
        lg:    '0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)',
        xl:    '0 20px 25px -5px rgba(0,0,0,0.10), 0 8px 10px -6px rgba(0,0,0,0.10)',
        inner: 'inset 0 2px 4px 0 rgba(0,0,0,0.06)',
      },

      transitionDuration: {
        instant: '100ms',
        fast:    '200ms',
        normal:  '300ms', // signature
        slow:    '500ms', // large image transforms
      },

      transitionTimingFunction: {
        'ease-out':    'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in':     'cubic-bezier(0.4, 0, 1, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce':      'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      screens: {
        md: '1024px', // THE ONLY BREAKPOINT
      },

      maxWidth: {
        container: '1024px',
      },

    },
  },

  plugins: [],
};
