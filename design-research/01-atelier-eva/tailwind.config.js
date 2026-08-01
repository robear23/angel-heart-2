/** @type {import('tailwindcss').Config} */
// Design identity extracted from https://www.ateliereva.com/
// Generated: 2026-07-30 — Aesthetic: Editorial (luxury gallery / spa)
//
// Source has no prefers-color-scheme dark mode; black is an authored section
// colour. darkMode is set to 'class' so you can opt into the recommended
// inversion documented in DESIGN.md.

module.exports = {
  content: ['./src/**/*.{html,js,jsx,ts,tsx,vue,svelte}'],
  darkMode: 'class',

  theme: {
    extend: {

      colors: {
        primary: {
          DEFAULT: '#B27659', // terracotta
          dark:    '#804834',
          light:   '#EDDCD5',
        },
        secondary: {
          DEFAULT: '#CCAD99', // clay — nav bar
        },
        accent: {
          DEFAULT: '#000000',
        },
        neutral: {
          50:  '#FAFAFA',
          100: '#F6F6F6',
          200: '#E7E7E7',
          300: '#D0D0D0',
          400: '#C4C4C4',
          500: '#797979',
          600: '#6E6E6E',
          700: '#3E3E3E',
          800: '#272727',
          900: '#0E0E0E',
        },
        success: '#16A34A', // inferred
        warning: '#D97706', // inferred
        error:   '#F0523D',
        info:    '#00B2FF',
        surface: {
          DEFAULT: '#FBF3EE', // warm cream
          raised:  '#E7DCD5', // warm greige
          clay:    '#CCAD99',
          inverse: '#000000',
          overlay: '#FFFFFF',
        },
      },

      fontFamily: {
        heading: ['matrix-ii', 'Zilla Slab', 'Georgia', 'serif'],
        body:    ['Arimo', 'Helvetica', 'Arial', 'sans-serif'],
        mono:    ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },

      fontSize: {
        xs:   ['0.75rem',  { lineHeight: '1.5',  letterSpacing: '0.05em' }],
        sm:   ['0.875rem', { lineHeight: '1.5',  letterSpacing: '0' }],
        base: ['1rem',     { lineHeight: '1.6',  letterSpacing: '0' }],
        lg:   ['1.125rem', { lineHeight: '1.5',  letterSpacing: '0' }],
        xl:   ['1.5rem',   { lineHeight: '1.3',  letterSpacing: '-0.03em' }],
        '2xl':['1.875rem', { lineHeight: '1.25', letterSpacing: '-0.03em' }],
        '3xl':['2.375rem', { lineHeight: '1.2',  letterSpacing: '-0.03em' }],
        '4xl':['3rem',     { lineHeight: '1.1',  letterSpacing: '-0.03em' }],
        '5xl':['4rem',     { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        '6xl':['5rem',     { lineHeight: '1.0',  letterSpacing: '-0.03em' }],
      },

      fontWeight: {
        normal:    '400',
        medium:    '500',
        semibold:  '600',
        bold:      '700', // all headings
        extrabold: '800',
      },

      letterSpacing: {
        tight:  '-0.03em', // every heading
        snug:   '-0.01em',
        normal: '0em',
        wide:   '0.05em',
        wider:  '0.08em',
      },

      lineHeight: {
        tight:   '1.1',
        snug:    '1.25',
        normal:  '1.5',
        relaxed: '1.6',
      },

      spacing: {
        px:  '1px',
        1:   '4px',
        2:   '8px',
        3:   '12px',
        4:   '16px',
        5:   '20px',
        6:   '24px',
        8:   '32px',
        10:  '40px',
        12:  '48px',
        16:  '64px',
        20:  '80px',
        24:  '96px',
        32:  '128px',
      },

      borderRadius: {
        none: '0',      // the default
        sm:   '2px',
        md:   '5px',    // form fields
        lg:   '8px',
        xl:   '12px',
        '2xl':'16px',
        full: '9999px',
      },

      borderWidth: {
        hairline: '1px',
        button:   '2px',
      },

      boxShadow: {
        none:  'none', // the source uses no elevation
        sm:    '0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10)',
        md:    '0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10)',
        lg:    '0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)',
        xl:    '0 20px 25px -5px rgba(0,0,0,0.10), 0 8px 10px -6px rgba(0,0,0,0.10)',
        inner: 'inset 0 2px 4px 0 rgba(0,0,0,0.06)',
      },

      transitionDuration: {
        instant: '75ms',
        fast:    '150ms',
        normal:  '200ms',
        slow:    '300ms', // signature button inversion
      },

      transitionTimingFunction: {
        'ease-out':    'cubic-bezier(0.33, 1, 0.68, 1)', // the site's own easing
        'ease-in':     'cubic-bezier(0.4, 0, 1, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce':      'cubic-bezier(0.34, 1.56, 0.64, 1)', // avoid — not used by source
      },

      screens: {
        sm:  '640px',
        md:  '768px',  // the only real breakpoint in the source
        lg:  '1024px',
        xl:  '1280px',
        '2xl': '1440px',
      },

      maxWidth: {
        container: '1440px',
      },

    },
  },

  plugins: [],
};
