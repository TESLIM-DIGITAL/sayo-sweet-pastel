import { useId } from 'react';
import PropTypes from 'prop-types';

import Caption from '../components/typography/Caption';
import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';

/**
 * Configuration-driven contact methods. The link destination is declared by
 * the content layer, keeping operational details out of the presentation.
 */
function ContactDetails({ content }) {
  const titleId = useId();

  return (
    <Section
      aria-labelledby={titleId}
      className="contact-details"
      containerSize="wide"
      spacing="lg"
    >
      <Stack as="header" className="contact-section-heading" gap="sm">
        <Label as="p" tone="muted">
          {content.eyebrow}
        </Label>
        <Heading id={titleId} level={2}>
          {content.title}
        </Heading>
        <Text leading="relaxed" size="lg" tone="muted">
          {content.description}
        </Text>
      </Stack>

      <ul className="contact-details__list">
        {content.methods.map((method) => (
          <li key={method.id}>
            <Card
              as="a"
              className="contact-method-card"
              href={method.href}
              interactive
              padding="lg"
            >
              <Stack gap="sm">
                <Heading level={3} size="2xl">
                  {method.title}
                </Heading>
                <Text leading="relaxed" tone="muted">
                  {method.description}
                </Text>
                <Text as="span" size="lg" tone="accent" weight="semibold">
                  {method.value}
                </Text>
                <Caption as="span" tone="muted">
                  {method.actionLabel}
                </Caption>
              </Stack>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}

ContactDetails.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    methods: PropTypes.arrayOf(
      PropTypes.shape({
        actionLabel: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
        href: PropTypes.string.isRequired,
        id: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      })
    ).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default ContactDetails;
