/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Homepage Content Configuration
 * ============================================================================
 *
 * All homepage marketing copy, calls to action, and temporary media references
 * live here so the page and its sections remain presentation-focused.
 */

export const homeContent = {
  meta: {
    title: 'Handcrafted Cakes & Sweet Moments',
    description:
      'Discover thoughtfully handcrafted cakes, desserts, and sweet details for celebrations and everyday moments.',
  },

  hero: {
    eyebrow: 'Made for your sweetest moments',
    title: 'Thoughtfully made treats for celebrations big and small.',
    description:
      'From softly iced celebration cakes to little boxes of joy, every Sayo Sweet Pastel order is made to feel personal, polished, and worth gathering around.',
    primaryAction: {
      label: 'Explore the collection',
      href: '/shop',
    },
    secondaryAction: {
      label: 'Discover sweet living',
      href: '/lifestyle',
    },
    image: {
      src: '/images/home/hero-pastel-table-placeholder.webp',
      alt: 'Temporary placeholder of a softly styled pastel dessert table',
      isPlaceholder: true,
    },
  },

  introduction: {
    eyebrow: 'The Sayo Sweet Pastel way',
    title: 'Desserts with a gentle sense of occasion.',
    description:
      'Sayo Sweet Pastel brings together joyful flavors, delicate finishes, and the kind of thoughtful details that make a simple moment feel beautifully considered.',
  },

  featuredProducts: {
    eyebrow: 'A little something lovely',
    title: 'The current favourites',
    description:
      'A considered edit of celebration-ready cakes and shareable treats, all designed with soft colour, generous flavor, and a touch of delight.',
    productIds: [
      'strawberry-shortcake',
      'vanilla-celebration-cake',
      'pastel-macarons',
    ],
    action: {
      label: 'View all treats',
      href: '/shop',
    },
  },

  lifestylePreview: {
    eyebrow: 'Beyond the bakery',
    title: 'A softer way to celebrate everyday life.',
    description:
      'Browse gentle baking notes, hosting inspiration, and small rituals for making ordinary days feel a little sweeter.',
    articlesHeading: 'From the journal',
    reelsHeading: 'Small moments on video',
    articleIds: [
      'setting-a-pastel-table',
      'little-guide-to-cake-care',
    ],
    reelIds: ['buttercream-swirls', 'morning-baking-notes'],
    action: {
      label: 'Visit the lifestyle journal',
      href: '/lifestyle',
    },
  },

  about: {
    eyebrow: 'Made with intention',
    title: 'A home bakery for thoughtful celebrations.',
    description:
      'Every Sayo Sweet Pastel creation begins with a simple idea: the sweetest memories are often made around a table. Our bakes are designed to bring warmth, beauty, and a little extra ease to those moments.',
    image: {
      src: '/images/home/about-sayo-placeholder.webp',
      alt: 'Temporary placeholder of a baker adding a finishing touch to a cake',
      isPlaceholder: true,
    },
  },

  callsToAction: {
    eyebrow: 'Make room for something sweet',
    title: 'A lovely place to begin.',
    description:
      'Whether you are planning ahead or simply looking for a little inspiration, there is a sweet next step waiting for you.',
    shop: {
      title: 'Planning something lovely?',
      description:
        'Explore our placeholder collection while the first Sayo Sweet Pastel menu is being prepared.',
      action: {
        label: 'Browse the collection',
        href: '/shop',
      },
    },
    contact: {
      title: 'Have a celebration in mind?',
      description:
        'Share the details of your occasion and we will help you find a sweet way to mark it.',
      action: {
        label: 'Get in touch',
        href: '/contact',
      },
    },
  },
};

export default homeContent;
