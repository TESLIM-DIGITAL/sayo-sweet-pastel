import { useId } from 'react';

import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';
import { homeContent } from '../config/home';

/**
 * Centered brand introduction composed from the homepage content contract.
 */
function Introduction() {
  const titleId = useId();
  const { introduction } = homeContent;

  return (
    <Section
      aria-labelledby={titleId}
      className="home-introduction"
      containerSize="narrow"
      spacing="md"
      tone="muted"
    >
      <Stack
        align="center"
        as="header"
        className="home-introduction__content"
        gap="md"
      >
        <Label as="p" tone="muted">
          {introduction.eyebrow}
        </Label>
        <Heading align="center" id={titleId} level={2}>
          {introduction.title}
        </Heading>
        <Text align="center" leading="relaxed" size="lg" tone="muted">
          {introduction.description}
        </Text>
      </Stack>
    </Section>
  );
}

export default Introduction;
