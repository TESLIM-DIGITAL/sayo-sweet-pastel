/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Site Configuration
 * ============================================================================
 *
 * Centralized website identity, contact information,
 * SEO defaults, social profiles and legal metadata.
 *
 * This file is intentionally limited to information that
 * describes the website and brand as a whole.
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

  legal: {
    copyrightOwner: 'Sayo Sweet Pastel',

    rights: 'All rights reserved.',
  },

  footer: {
    navigationHeading: 'Explore',

    contactHeading: 'Stay in touch',

    instagramLabel: 'Instagram',

    origin: 'Made with care in Nigeria.',
  },

  deployment: {
    environment: 'production',

    hosting: 'Vercel',
  },
};
