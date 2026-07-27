/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Support & Checkout Configuration
 * ============================================================================
 *
 * Centralized customer support, delivery, checkout,
 * and payment configuration.
 */

export const support = {
  businessHours: {
    weekdays: 'Monday – Friday | 9:00 AM – 6:00 PM',
    saturday: 'Saturday | 10:00 AM – 4:00 PM',
    sunday: 'Closed',
  },

  responseTime: 'Within 24 hours',

  deliveryNotice:
    'Delivery fees are calculated at checkout depending on destination.',

  orderNotice:
    'Orders are freshly prepared. Advance notice is recommended for celebration cakes.',

  refundPolicy:
    'Due to the nature of freshly prepared food products, completed orders are generally non-refundable once production has started.',
};

export const checkout = {
  currency: 'NGN',

  currencySymbol: '₦',

  defaultDeliveryFee: 2000,

  minimumOrderAmount: 1500,

  paymentNotice:
    'Online payment integration is currently under development. Customers will soon be able to securely complete payments using OPay and PalmPay.',

  customerFields: [
    'name',
    'phone',
    'email',
    'deliveryAddress',
  ],
};

export const paymentMethods = [
  {
    id: 'opay',

    name: 'OPay',

    description: 'Pay securely using your OPay account.',

    enabled: false,

    comingSoon: true,
  },

  {
    id: 'palmpay',

    name: 'PalmPay',

    description: 'Pay securely using your PalmPay wallet.',

    enabled: false,

    comingSoon: true,
  },
];

export const backend = {
  checkoutEndpoint: '/api/checkout',

  orderStatusEndpoint: '/api/orders/:id',

  webhookReady: true,

  paymentProviderReady: false,
};

export const shipping = {
  localDelivery: true,

  pickupAvailable: false,

  nationwideDelivery: false,
};