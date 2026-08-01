export const navigation = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    type: 'internal',
    showInHeader: true,
    showInFooter: true,
  },

  {
    id: 'shop',
    label: 'Shop',
    path: '/shop',
    type: 'internal',
    showInHeader: true,
    showInFooter: true,
  },

  {
    id: 'lifestyle',
    label: 'Lifestyle',
    path: '/lifestyle',
    type: 'internal',
    showInHeader: true,
    showInFooter: true,
  },

  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    type: 'internal',
    showInHeader: true,
    showInFooter: true,
  },

  {
    id: 'checkout',
    label: 'Checkout',
    path: '/checkout',
    type: 'internal',
    showInHeader: true,
    showInFooter: false,

    children: [
      {
        id: 'checkout-opay',
        label: 'Pay with OPay',
        path: '/checkout/opay',
        type: 'internal',
      },

      {
        id: 'checkout-palmpay',
        label: 'Pay with PalmPay',
        path: '/checkout/palmpay',
        type: 'internal',
      },
    ],
  },
];