/** @type {import('tailwindcss').Config} */
// Design identity extracted from https://latatuajeria.com/
// Generated: 2026-07-30 — Aesthetic: Bold (brutalist editorial)
// Awwwards Honorable Mention 2025 (avg 8.26) — Dominiozero
//
// The site is dark by default with no light mode, so darkMode is set to
// 'class' purely so you can opt into the inversion noted in DESIGN.md.

module.exports = {
  content: ['./src/**/*.{html,js,jsx,ts,tsx,vue,svelte}'],
  darkMode: 'class',

  theme: {
    extend: {

      colors: {
        primary: {
          DEFAULT: '#F70806', // blood red — TYPE AND HOVER ONLY
          dark:    '#C40604',
          light:   '#FF4A48',
        },
        secondary: {
          DEFAULT: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#FFBC7D', // page-transition wipe
        },
        neutral: {
          50:  '#F8F8F8',
          100: '#EDEDED',
          200: '#D4D4D4',
          300: '#A9A9A9',
          400: '#69727D',
          500: '#54595F',
          600: '#3A3D42',
          700: '#2C2C2C',
          800: '#1F2124',
          900: '#0D1821', // blue-black — NOT the page background
        },
        success: '#5CB85C',
        warning: '#F0AD4E',
        error:   '#D9534F',
        info:    '#5BC0DE',
        surface: {
          DEFAULT: '#000000', // true black ground
          raised:  '#0D1821',
          light:   '#F8F8F8',
          overlay: '#000000',
        },
      },

      fontFamily: {
        heading: ['BDO-Grotesk-Medium', 'Archivo', 'Arial', 'Helvetica', 'sans-serif'],
        script:  ['Great Warrior', 'cursive'],
        body:    ['Overpass Mono', 'ui-monospace', 'monospace'],
        mono:    ['Overpass Mono', 'ui-monospace', 'monospace'],
      },

      fontSize: {
        xs:     ['0.75rem',   { lineHeight: '1.5',   letterSpacing: '0.3px' }],
        sm:     ['0.875rem',  { lineHeight: '1.5',   letterSpacing: '0.35px' }],
        base:   ['1rem',      { lineHeight: '1.6',   letterSpacing: '0.35px' }],
        lg:     ['1.25rem',   { lineHeight: '1.4',   letterSpacing: '0.3px' }],
        xl:     ['1.5rem',    { lineHeight: '1.3',   letterSpacing: '0.3px' }],
        '2xl':  ['2.125rem',  { lineHeight: '1.25',  letterSpacing: '0.3px' }],
        '3xl':  ['2.875rem',  { lineHeight: '1.2',   letterSpacing: '0.7px' }],
        '4xl':  ['4.375rem',  { lineHeight: '1.1',   letterSpacing: '0' }],
        '5xl':  ['6.5rem',    { lineHeight: '110px', letterSpacing: '-0.01em' }],
        '6xl':  ['9.375rem',  { lineHeight: '1.0',   letterSpacing: '-0.02em' }],
        script: ['5.3125rem', { lineHeight: '1.0',   letterSpacing: '0' }],
      },

      fontWeight: {
        light:    '300',
        normal:   '400',
        medium:   '500', // BDO Grotesk Medium — all display type
        semibold: '600',
        bold:     '700',
      },

      letterSpacing: {
        tight:  '-0.02em',
        snug:   '-0.01em',
        normal: '0.3px',
        wide:   '0.35px',
        wider:  '0.7px',
      },

      lineHeight: {
        display: '1.0',
        tight:   '1.06',
        snug:    '1.25',
        normal:  '1.5',
        relaxed: '1.6',
      },

      spacing: {
        px:    '1px',
        1:     '4px',
        2:     '8px',
        3:     '12px',
        '3.5': '13px', // paragraph margin-block-end
        4:     '16px',
        5:     '20px',
        6:     '24px',
        8:     '32px',
        10:    '40px',
        12:    '48px',
        16:    '64px',
        20:    '80px',
        24:    '96px',
        32:    '128px',
      },

      borderRadius: {
        none: '0',      // the default
        sm:   '2px',
        md:   '4px',
        lg:   '8px',
        xl:   '16px',
        pill: '30px',   // BUTTONS — the signature shape
        full: '9999px',
      },

      boxShadow: {
        none:  'none', // depth is layering, not elevation
        sm:    '0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10)',
        md:    '0 4px 6px -1px rgba(0,0,0,0.10), 0 2px 4px -2px rgba(0,0,0,0.10)',
        lg:    '0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)',
        xl:    '0 20px 25px -5px rgba(0,0,0,0.10), 0 8px 10px -6px rgba(0,0,0,0.10)',
        inner: 'inset 0 2px 4px 0 rgba(0,0,0,0.06)',
      },

      transitionDuration: {
        instant: '75ms',
        fast:    '100ms',
        normal:  '200ms',
        slow:    '300ms', // signature
      },

      transitionTimingFunction: {
        'ease-out':    'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in':     'cubic-bezier(0.4, 0, 1, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce':      'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      screens: {
        xs: '425px',
        sm: '768px',
        md: '1024px',
        lg: '1200px',
        xl: '1440px',
      },

      maxWidth: {
        container:      '1412px',
        'container-md': '1024px',
        'container-sm': '767px',
      },

    },
  },

  plugins: [],
};
