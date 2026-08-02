/**
 * ============================================================================
 * SWEET PASTEL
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
    name: 'Sweet Pastel',

    shortName: 'SP',

    tagline:
      'Curated pastries, baking inspiration, pastel aesthetics and intentional living.',
  },

  website: {
    title: 'Sweet Pastel',

    description:
      'Discover handcrafted pastries, celebration cakes, baking inspiration, pastel aesthetics and lifestyle content from Sweet Pastel.',

    language: 'en',

    locale: 'en_NG',

    domain: 'https://sweetpastel.vercel.app',
  },

  contact: {
    email: 'hello@sweetpastel.com',
  },

  social: {
    instagram: 'https://instagram.com/sweetpastel',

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
    copyright: '© 2026 Sweet Pastel',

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
