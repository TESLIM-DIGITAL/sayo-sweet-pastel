/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Site Configuration
 * ============================================================================
 *
 * Centralized website identity, contact information,
 * SEO defaults, social profiles, deployment metadata,
 * and global footer content.
 *
 * Components should consume this configuration rather than
 * embedding business or branding content directly.
 */

export const site = {
  brand: {
    name: 'Sayo Sweet Pastel',

    shortName: 'SSP',

    tagline:
      'Curated pastries, baking inspiration, pastel aesthetics and intentional living.',
  },

  website: {
    title: 'Sayo Sweet Pastel',

    description:
      'Discover handcrafted pastries, celebration cakes, baking inspiration, pastel aesthetics and lifestyle content from Sayo Sweet Pastel.',

    language: 'en',

    locale: 'en_NG',

    domain: 'https://sayosweetpastel.vercel.app',
  },

  contact: {
    email: 'busayojemilehin1@gmail.com',
  },

  social: {
    instagram: 'https://instagram.com/sayosweetpastel',

    substack: null,
  },

    footer: {
    /**
     * ------------------------------------------------------------------------
     * Legacy footer content
     * ------------------------------------------------------------------------
     * These values are intentionally retained for backward compatibility while
     * the application transitions to the simplified footer. Remove them only
     * after confirming no remaining components consume them.
     */
    navigationHeading: 'Explore',

    contactHeading: 'Stay in touch',

    instagramLabel: 'Instagram',

    origin: 'Made with care in Nigeria.',

    /**
     * ------------------------------------------------------------------------
     * Current footer branding
     * ------------------------------------------------------------------------
     */
    copyright: '© 2026 Sayo Sweet Pastel',

    developer: {
      name: 'TESLIM DIGITAL',

      logo: {
        src: '/images/branding/teslim-digital-footer-logo.png',

        alt: 'TESLIM DIGITAL',
      },
    },
  },

  deployment: {
    environment: 'production',

    hosting: 'Vercel',
  },
};

export default site;