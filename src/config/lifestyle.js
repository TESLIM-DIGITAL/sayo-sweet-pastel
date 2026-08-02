/**
 * ============================================================================
 * SWEET PASTEL
 * Lifestyle Content Configuration
 * ============================================================================
 *
 * This file keeps editorial articles and Instagram Reels independent from the
 * Lifestyle page. External destinations declare their new-tab behavior here,
 * allowing future Substack and Instagram content without component rewrites.
 */

export const lifestyleContent = {
  meta: {
    title: 'Lifestyle Journal',
    description:
      'Baking notes, soft hosting inspiration, and everyday rituals from Sweet Pastel.',
  },

  pageHeader: {
    eyebrow: 'The lifestyle journal',
    title: 'Notes on baking, beauty, and sweeter everyday rituals.',
    description:
      'A gentle collection of recipes, hosting ideas, and creative moments to return to whenever you need a little inspiration.',
  },

  sections: {
    articles: {
      eyebrow: 'Journal notes',
      title: 'A little more to linger over.',
      description:
        'Save these thoughtful notes for the next slow morning, easy gathering, or celebration in the making.',
    },

    reels: {
      eyebrow: 'From the kitchen',
      title: 'Small moments in motion.',
      description:
        'A future home for soft, behind-the-scenes glimpses of the details that make each bake feel special.',
    },
  },
};

/**
 * Temporary editorial entries. The `destination` object supports internal
 * routes and future Substack URLs using one consistent rendering contract.
 */
export const lifestyleArticles = [
  {
    id: 'setting-a-pastel-table',
    slug: 'setting-a-pastel-table',
    title: 'Setting a Pastel Table for an Easy Afternoon Gathering',
    excerpt:
      'A few thoughtful layers, fresh flowers, and a cake worth lingering over are all it takes to make a simple table feel special.',
    category: 'Hosting',
    readTime: '4 min read',
    image: '/images/lifestyle/placeholders/pastel-table.webp',
    alt: 'Temporary placeholder image for a pastel afternoon table setting',
    isPlaceholder: true,
    status: 'coming-soon',
    destination: {
      type: 'internal',
      href: '/lifestyle/setting-a-pastel-table',
      opensInNewTab: false,
    },
  },

  {
    id: 'little-guide-to-cake-care',
    slug: 'little-guide-to-cake-care',
    title: 'A Little Guide to Keeping Celebration Cakes Lovely',
    excerpt:
      'From the journey home to the first slice, these calm, practical notes help every celebration cake look and taste its best.',
    category: 'Baking Notes',
    readTime: '3 min read',
    image: '/images/lifestyle/placeholders/cake-care.webp',
    alt: 'Temporary placeholder image for a carefully finished celebration cake',
    isPlaceholder: true,
    status: 'coming-soon',
    destination: {
      type: 'internal',
      href: '/lifestyle/little-guide-to-cake-care',
      opensInNewTab: false,
    },
  },

  {
    id: 'small-joys-of-sunday-baking',
    slug: 'small-joys-of-sunday-baking',
    title: 'The Small Joys of Sunday Baking',
    excerpt:
      'A slower morning, a warm oven, and a recipe made without rushing: a soft reset for the week ahead.',
    category: 'Slow Living',
    readTime: '5 min read',
    image: '/images/lifestyle/placeholders/sunday-baking.webp',
    alt: 'Temporary placeholder image for a relaxed Sunday baking scene',
    isPlaceholder: true,
    status: 'coming-soon',
    destination: {
      type: 'substack',
      href: null,
      opensInNewTab: true,
    },
  },
];

/**
 * Temporary Instagram Reel entries. Replace `permalink` and `embedUrl` when
 * each Reel is published; the `opensInNewTab` flag preserves platform-safe
 * navigation without coupling it to page logic.
 */
export const instagramReels = [
  {
    id: 'buttercream-swirls',
    title: 'Buttercream Swirls, Slowly',
    caption:
      'A close-up placeholder for the finishing touches that make a simple cake feel quietly celebratory.',
    thumbnail: '/images/lifestyle/placeholders/buttercream-swirls.webp',
    alt: 'Temporary placeholder image for buttercream swirls on a cake',
    isPlaceholder: true,
    permalink: null,
    embedUrl: null,
    opensInNewTab: true,
  },

  {
    id: 'morning-baking-notes',
    title: 'Morning Baking Notes',
    caption:
      'A placeholder Reel concept for gentle kitchen rituals, from the first measured ingredient to a warm tray from the oven.',
    thumbnail: '/images/lifestyle/placeholders/morning-baking-notes.webp',
    alt: 'Temporary placeholder image for a calm morning baking scene',
    isPlaceholder: true,
    permalink: null,
    embedUrl: null,
    opensInNewTab: true,
  },
];

export const featuredLifestyleArticles = lifestyleArticles.slice(0, 2);

export default lifestyleContent;
