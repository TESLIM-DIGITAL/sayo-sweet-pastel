import { useId } from 'react';
import { Link } from 'react-router-dom';

import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';
import { homeContent } from '../config/home';

/**
 * Configurable closing actions for visitors ready to browse or make contact.
 */
function CallsToAction() {
  const titleId = useId();
  const { callsToAction } = homeContent;
  const actions = [
    {
      content: callsToAction.shop,
      variant: 'accent',
    },
    {
      content: callsToAction.contact,
      variant: 'muted',
    },
  ];

  return (
    <Section
      aria-labelledby={titleId}
      className="home-cta"
      containerSize="wide"
      spacing="lg"
    >
      <Stack as="header" className="home-cta__heading" gap="sm">
        <Label as="p" tone="muted">
          {callsToAction.eyebrow}
        </Label>
        <Heading id={titleId} level={2}>
          {callsToAction.title}
        </Heading>
        <Text leading="relaxed" tone="muted">
          {callsToAction.description}
        </Text>
      </Stack>

      <div className="home-cta__grid">
        {actions.map(({ content, variant }) => (
          <Card
            key={content.action.href}
            className="home-cta-card"
            padding="lg"
            variant={variant}
          >
            <Stack className="home-cta-card__content" gap="md">
              <Heading level={3} size="3xl">
                {content.title}
              </Heading>
              <Text leading="relaxed" tone="muted">
                {content.description}
              </Text>
              <Button as={Link} to={content.action.href} variant="tertiary">
                {content.action.label}
              </Button>
            </Stack>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export default CallsToAction;
