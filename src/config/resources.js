/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Resources & Product Configuration
 * ============================================================================
 *
 * Centralized application content.
 *
 * Components should render these objects instead of hardcoding
 * products, categories, or navigation resources.
 */

export const productCategories = [
  {
    id: 'cakes',
    label: 'Cakes',
  },
  {
    id: 'cupcakes',
    label: 'Cupcakes',
  },
  {
    id: 'pastries',
    label: 'Pastries',
  },
  {
    id: 'cookies',
    label: 'Cookies',
  },
];

/**
 * Temporary pre-launch catalog. Image paths intentionally live beneath the
 * placeholders directory so production photography can replace them without
 * changing product-card logic.
 */
export const products = [
  {
    id: 'strawberry-shortcake',
    name: 'Strawberry Shortcake',
    category: 'cakes',
    description:
      'Tender vanilla sponge layered with strawberry compote and cloud-soft cream for an effortlessly celebratory slice.',
    price: 47500,
    image: '/images/products/placeholders/strawberry-shortcake.webp',
    alt: 'Temporary placeholder image for a strawberry shortcake',
    isPlaceholder: true,
    featured: true,
    available: false,
    availabilityLabel: 'Launching soon',
  },

  {
    id: 'vanilla-celebration-cake',
    name: 'Vanilla Celebration Cake',
    category: 'cakes',
    description:
      'A classic vanilla cake with a delicate buttercream finish, made for birthdays, milestones, and every lovely in-between.',
    price: 42500,
    image: '/images/products/placeholders/vanilla-celebration-cake.webp',
    alt: 'Temporary placeholder image for a vanilla celebration cake',
    isPlaceholder: true,
    featured: true,
    available: false,
    availabilityLabel: 'Launching soon',
  },

  {
    id: 'chocolate-cupcakes',
    name: 'Chocolate Cupcakes',
    category: 'cupcakes',
    description:
      'Rich cocoa cupcakes topped with a silky chocolate swirl and a little moment of everyday indulgence.',
    price: 8500,
    image: '/images/products/placeholders/chocolate-cupcakes.webp',
    alt: 'Temporary placeholder image for chocolate cupcakes',
    isPlaceholder: true,
    featured: false,
    available: false,
    availabilityLabel: 'Launching soon',
  },

  {
    id: 'pastel-macarons',
    name: 'Pastel Macarons',
    category: 'pastries',
    description:
      'A light, colorful assortment of crisp almond shells and creamy centers, boxed for sharing or keeping close.',
    price: 9500,
    image: '/images/products/placeholders/pastel-macarons.webp',
    alt: 'Temporary placeholder image for a box of pastel macarons',
    isPlaceholder: true,
    featured: true,
    available: false,
    availabilityLabel: 'Launching soon',
  },

  {
    id: 'butter-cookies',
    name: 'Butter Cookies',
    category: 'cookies',
    description:
      'Delicate, buttery cookies with a tender crumb and a simple sweetness suited to tea, gifting, and slow afternoons.',
    price: 6500,
    image: '/images/products/placeholders/butter-cookies.webp',
    alt: 'Temporary placeholder image for butter cookies',
    isPlaceholder: true,
    featured: false,
    available: false,
    availabilityLabel: 'Launching soon',
  },
];

export const featuredProducts = products.filter(
  (product) => product.featured
);

export const resources = [
  {
    id: 1,
    title: 'Instagram',
    url: 'https://www.instagram.com/sayosweetpastel',
    type: 'external',
    category: 'Social',
    featured: true,
  },

  {
    id: 2,
    title: 'Shop',
    url: '/shop',
    type: 'internal',
    category: 'Website',
    featured: true,
  },

  {
    id: 3,
    title: "Sayo's Lifestyle",
    url: '/lifestyle',
    type: 'internal',
    category: 'Website',
    featured: true,
  },

  {
    id: 4,
    title: 'Contact',
    url: '/contact',
    type: 'internal',
    category: 'Website',
    featured: true,
  },
];
