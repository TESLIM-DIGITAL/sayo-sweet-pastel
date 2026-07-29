import { useId } from 'react';

import BrandSignature from '../components/brand/BrandSignature';
import HomeMedia from '../components/resources/HomeMedia';
import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';
import { homeContent } from '../config/home';

/**
 * Brand story section sourced from the configurable homepage About content.
 */
function About() {
  const titleId = useId();
  const { about } = homeContent;

  return (
    <Section
      aria-labelledby={titleId}
      className="home-about"
      containerSize="wide"
      spacing="lg"
    >
      <div className="home-about__layout">
        <HomeMedia className="home-about__media" media={about.image} />
        <Stack as="header" className="home-about__content" gap="md">
          <Label as="p" tone="muted">
            {about.eyebrow}
          </Label>
          <Heading id={titleId} level={2}>
            {about.title}
          </Heading>
          <Text leading="relaxed" size="lg" tone="muted">
            {about.description}
          </Text>
          <BrandSignature />
        </Stack>
      </div>
    </Section>
  );
}

export default About;
