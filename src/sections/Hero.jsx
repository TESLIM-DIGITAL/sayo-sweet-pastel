import { useId } from 'react';
import { Link } from 'react-router-dom';

import HomeMedia from '../components/resources/HomeMedia';
import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Button from '../components/ui/Button';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';
import { homeContent } from '../config/home';

/**
 * Homepage introduction driven exclusively by the configured hero content.
 */
function Hero() {
  const titleId = useId();
  const { hero } = homeContent;

  return (
    <Section
      aria-labelledby={titleId}
      className="home-hero"
      containerSize="wide"
      spacing="lg"
    >
      <div className="home-hero__layout">
        <Stack as="header" className="home-hero__content" gap="lg">
          <Label as="p" tone="muted">
            {hero.eyebrow}
          </Label>
          <Heading id={titleId} level={1}>
            {hero.title}
          </Heading>
          <Text leading="relaxed" size="lg" tone="muted">
            {hero.description}
          </Text>
          <div className="home-hero__actions">
            <Button as={Link} to={hero.primaryAction.href}>
              {hero.primaryAction.label}
            </Button>
            <Button as={Link} to={hero.secondaryAction.href} variant="tertiary">
              {hero.secondaryAction.label}
            </Button>
          </div>
        </Stack>
        <HomeMedia className="home-hero__media" media={hero.image} />
      </div>
    </Section>
  );
}

export default Hero;
