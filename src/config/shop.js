/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Shop Page Content Configuration
 * ============================================================================
 *
 * Owns the Shop page's editorial content.
 *
 * Product data remains in src/config/resources.js.
 * This file intentionally contains only page copy, calls to action,
 * and page-specific metadata so the Shop presentation remains completely
 * configuration-driven.
 */

export const shopContent = {
  meta: {
    title: 'Shop',

    description:
      'Browse the current Sayo Sweet Pastel collection of handcrafted cakes, pastries, cupcakes, cookies, and celebration treats.',
  },

  header: {
    eyebrow: 'Our Collection',

    title: 'Thoughtfully handcrafted treats.',

    description:
      'Explore our current pre-launch collection of celebration cakes, pastries, cupcakes, and sweet treats. Every item is prepared with care and designed to make everyday moments and special occasions feel beautifully memorable.',
  },

  emptyState: {
    title: 'Our collection is being prepared.',

    description:
      'We are carefully preparing the first Sayo Sweet Pastel collection. Please check back soon for our full menu of handcrafted treats.',
  },
};

export default shopContent;