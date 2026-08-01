/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Design System Theme
 * ============================================================================
 *
 * Visual source of truth for the application.
 *
 * Components should consume the generated CSS custom properties instead of
 * defining palette, spacing, typography, or layout values directly.
 *
 * NOTE:
 * This revision intentionally introduces ONE new semantic color token:
 *
 *   colors.footer
 *
 * The footer component will consume this token instead of hardcoding a
 * chocolate-brown background.
 */

export const theme = {
  colors: {
    canvas: '#fffaf7',

    surface: '#ffffff',

    surfaceMuted: '#fff3ef',

    surfaceAccent: '#f9e7ed',

    text: '#3e2929',

    textSubtle: '#6f5f60',

    textSoft: '#907f80',

    primary: '#a94761',

    primaryHover: '#87364d',

    primarySoft: '#f8e3e9',

    secondary: '#9a6243',

    secondaryHover: '#75452f',

    secondarySoft: '#f7e9df',

    accent: '#646794',

    accentSoft: '#ececf8',

    border: '#ead8d4',

    borderStrong: '#d9bab2',

    focus: '#703347',

    success: '#3d765f',

    successSoft: '#e6f2ec',

    error: '#aa3f4b',

    errorSoft: '#fae7e9',

    /**
     * Semantic surface used exclusively for the global footer.
     *
     * This avoids hardcoding a chocolate-brown value inside components
     * and allows future brand adjustments from a single location.
     */
    footer: '#5b3a2e',
  },

  spacing: {
    zero: '0',

    '2xs': '0.25rem',

    xs: '0.5rem',

    sm: '0.75rem',

    md: '1rem',

    lg: '1.5rem',

    xl: '2rem',

    '2xl': '3rem',

    '3xl': '4.5rem',

    '4xl': '6rem',
  },

  typography: {
    fontFamily: {
      body: '"Avenir Next", Avenir, "Segoe UI", sans-serif',

      display:
        'Iowan Old Style, "Palatino Linotype", "Book Antiqua", Georgia, serif',
    },

    fontWeight: {
      regular: '400',

      medium: '500',

      semibold: '600',

      bold: '700',
    },

    fontSize: {
      xs: '0.75rem',

      sm: '0.875rem',

      md: '1rem',

      lg: '1.125rem',

      xl: '1.25rem',

      '2xl': '1.5rem',

      '3xl': '1.875rem',

      '4xl': '2.25rem',

      '5xl': '3rem',

      '6xl': '3.75rem',
    },

    lineHeight: {
      compact: '1.1',

      snug: '1.25',

      normal: '1.5',

      relaxed: '1.7',
    },

    letterSpacing: {
      compact: '-0.025em',

      normal: '0',

      wide: '0.08em',

      wider: '0.12em',
    },
  },

  shadows: {
    none: 'none',

    subtle: '0 1px 2px rgb(62 41 41 / 0.05)',

    card: '0 12px 30px rgb(91 58 58 / 0.08)',

    elevated: '0 20px 48px rgb(91 58 58 / 0.12)',
  },

  radius: {
    sm: '0.5rem',

    md: '0.75rem',

    lg: '1rem',

    xl: '1.5rem',

    pill: '999px',
  },

  borders: {
    subtle: '1px',

    strong: '2px',
  },

  layout: {
    contentNarrow: '42rem',

    content: '72rem',

    contentWide: '82rem',

    footerColumn: '12rem',

    pageInset: '1.5rem',

    pageInsetCompact: '1rem',
  },

  controls: {
    compactHeight: '2.25rem',

    defaultHeight: '2.75rem',

    largeHeight: '3rem',
  },

  transitions: {
    none: '0ms',

    fast: '150ms ease',

    standard: '220ms ease',

    slow: '360ms ease',
  },

  motion: {
    spinner: '800ms',
  },

  zIndex: {
    base: '0',

    header: '20',

    overlay: '40',

    modal: '50',

    toast: '60',
  },

  breakpoints: {
    tablet: '48rem',

    desktop: '64rem',
  },
};

const toKebabCase = (value) =>
  value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const flattenTokens = (tokens, prefix = '') =>
  Object.entries(tokens).reduce((variables, [key, value]) => {
    const tokenName = [prefix, toKebabCase(key)]
      .filter(Boolean)
      .join('-');

    if (typeof value === 'object' && value !== null) {
      return {
        ...variables,
        ...flattenTokens(value, tokenName),
      };
    }

    return {
      ...variables,
      [`--sayo-${tokenName}`]: value,
    };
  }, {});

/**
 * CSS custom properties consumed throughout the application.
 *
 * Breakpoints are intentionally excluded because media queries cannot consume
 * CSS custom properties.
 */
export const themeCssVariables = flattenTokens(
  Object.fromEntries(
    Object.entries(theme).filter(([key]) => key !== 'breakpoints')
  )
);

export default theme;