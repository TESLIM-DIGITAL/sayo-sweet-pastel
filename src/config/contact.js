import { site } from './site';
import { support } from './support';

/**
 * Contact-page content configuration. Operational details remain sourced from
 * the shared site and support configuration so there is one public record of
 * contact information and availability.
 */
export const contactContent = {
  meta: {
    title: 'Contact',
    description:
      'Contact Sweet Pastel for celebration cake enquiries, product questions, and thoughtful order planning.',
  },

  pageHeader: {
    eyebrow: 'Get in touch',
    title: 'Let’s make your next sweet moment feel considered.',
    description:
      'Whether you are planning a celebration or have a question about the upcoming collection, we would be lovely to hear from you.',
  },

  contactDetails: {
    eyebrow: 'A note away',
    title: 'Start with the details that matter to you.',
    description:
      'Tell us a little about the occasion, the feeling you want to create, and when you are hoping to celebrate.',
    methods: [
      {
        id: 'email',
        title: 'Email Sweet Pastel',
        description:
          'For celebration ideas, collection questions, and early order enquiries.',
        value: site.contact.email,
        href: `mailto:${site.contact.email}`,
        actionLabel: 'Send an email',
      },
    ],
  },

  availability: {
    eyebrow: 'A little planning note',
    title: 'When to reach out.',
    description:
      'The first Sweet Pastel collection is still being prepared. A little advance notice helps us give each occasion the care it deserves.',
    hoursTitle: 'Bakery hours',
    hours: support.businessHours,
    responseTime: {
      title: 'Typical reply time',
      value: support.responseTime,
    },
  },
};

export default contactContent;
