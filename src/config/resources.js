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
    id: 'parfaits',
    label: 'Parfaits',
  },
  {
    id: 'banana-bread',
    label: 'Banana Bread',
  },
];

export const products = [
  {
    id: 'red-velvet-cake',
    name: 'Red Velvet Celebration Cake',
    category: 'cakes',
    description:
      'Moist red velvet sponge layered with smooth cream cheese frosting for birthdays and celebrations.',
    price: 45000,
    image: '/images/products/red-velvet-cake.webp',
    alt: 'Red Velvet Celebration Cake',
    featured: true,
    available: true,
  },

  {
    id: 'chocolate-fudge-cake',
    name: 'Chocolate Fudge Cake',
    category: 'cakes',
    description:
      'Rich chocolate sponge covered in silky chocolate buttercream.',
    price: 40000,
    image: '/images/products/chocolate-fudge-cake.webp',
    alt: 'Chocolate Fudge Cake',
    featured: true,
    available: true,
  },

  {
    id: 'vanilla-cupcakes',
    name: 'Vanilla Cupcakes',
    category: 'cupcakes',
    description:
      'Soft vanilla cupcakes finished with smooth buttercream swirls.',
    price: 7500,
    image: '/images/products/vanilla-cupcakes.webp',
    alt: 'Vanilla Cupcakes',
    featured: false,
    available: true,
  },

  {
    id: 'strawberry-parfait',
    name: 'Strawberry Parfait',
    category: 'parfaits',
    description:
      'Creamy strawberry parfait layered with whipped cream and crunchy toppings.',
    price: 3500,
    image: '/images/products/strawberry-parfait.webp',
    alt: 'Strawberry Parfait',
    featured: true,
    available: true,
  },

  {
    id: 'banana-bread',
    name: 'Classic Banana Bread',
    category: 'banana-bread',
    description:
      'Freshly baked banana bread made from ripe bananas and premium ingredients.',
    price: 1500,
    image: '/images/products/banana-bread.webp',
    alt: 'Classic Banana Bread',
    featured: true,
    available: true,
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