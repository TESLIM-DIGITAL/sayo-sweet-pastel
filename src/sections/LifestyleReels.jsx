import { useId } from 'react';
import PropTypes from 'prop-types';

import LifestyleMedia from '../components/resources/LifestyleMedia';
import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';

const getReelLinkProps = ({ isPlaceholder, opensInNewTab, permalink }) => {
  if (isPlaceholder || !permalink) {
    return {};
  }

  return {
    as: 'a',
    href: permalink,
    interactive: true,
    rel: opensInNewTab ? 'noopener noreferrer' : undefined,
    target: opensInNewTab ? '_blank' : undefined,
  };
};

/**
 * Config-driven Reel preview grid. It is ready for published Instagram links
 * without coupling the page to an embed or external platform API.
 */
function LifestyleReels({ content, reels }) {
  const titleId = useId();

  return (
    <Section
      aria-labelledby={titleId}
      className="lifestyle-reels"
      containerSize="wide"
      spacing="lg"
      tone="muted"
    >
      <Stack as="header" className="lifestyle-section-heading" gap="sm">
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

      <ul className="lifestyle-reels__grid">
        {reels.map((reel) => (
          <li key={reel.id}>
            <Card
              {...getReelLinkProps(reel)}
              className="lifestyle-reel-card"
              padding="sm"
            >
              <LifestyleMedia
                className="lifestyle-reel-card__media"
                media={{
                  alt: reel.alt,
                  isPlaceholder: reel.isPlaceholder,
                  src: reel.thumbnail,
                }}
              />
              <Stack className="lifestyle-reel-card__content" gap="sm">
                <Heading level={3} size="2xl">
                  {reel.title}
                </Heading>
                <Text leading="relaxed" tone="muted">
                  {reel.caption}
                </Text>
              </Stack>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}

LifestyleReels.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
  reels: PropTypes.arrayOf(
    PropTypes.shape({
      alt: PropTypes.string.isRequired,
      caption: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
      isPlaceholder: PropTypes.bool,
      opensInNewTab: PropTypes.bool,
      permalink: PropTypes.string,
      thumbnail: PropTypes.string,
      title: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default LifestyleReels;
