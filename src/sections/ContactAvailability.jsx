import { useId } from 'react';
import PropTypes from 'prop-types';

import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';

/**
 * Displays configured bakery availability and response expectations using
 * semantic definitions that remain easy to update from shared support data.
 */
function ContactAvailability({ content }) {
  const titleId = useId();
  const hoursTitleId = useId();
  const responseTitleId = useId();

  return (
    <Section
      aria-labelledby={titleId}
      className="contact-availability"
      containerSize="wide"
      spacing="lg"
      tone="muted"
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

      <div className="contact-availability__grid">
        <Card
          aria-labelledby={hoursTitleId}
          as="section"
          className="contact-availability__card"
          padding="lg"
        >
          <Stack gap="md">
            <Heading id={hoursTitleId} level={3} size="2xl">
              {content.hoursTitle}
            </Heading>
            <dl className="contact-hours">
              {content.hours.map((period) => (
                <div className="contact-hours__item" key={period.id}>
                  <Text as="dt" size="sm" weight="semibold">
                    {period.label}
                  </Text>
                  <Text as="dd" size="sm" tone="muted">
                    {period.value}
                  </Text>
                </div>
              ))}
            </dl>
          </Stack>
        </Card>

        <Card
          aria-labelledby={responseTitleId}
          as="section"
          className="contact-availability__card"
          padding="lg"
        >
          <Stack gap="sm">
            <Heading id={responseTitleId} level={3} size="2xl">
              {content.responseTime.title}
            </Heading>
            <Text size="lg" tone="accent" weight="semibold">
              {content.responseTime.value}
            </Text>
          </Stack>
        </Card>
      </div>
    </Section>
  );
}

ContactAvailability.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    hours: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      })
    ).isRequired,
    hoursTitle: PropTypes.string.isRequired,
    responseTime: PropTypes.shape({
      title: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default ContactAvailability;
