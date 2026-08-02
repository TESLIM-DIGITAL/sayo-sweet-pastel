import { useId } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import LifestyleMedia from '../components/resources/LifestyleMedia';
import Caption from '../components/typography/Caption';
import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';

const getArticleLinkProps = ({ destination, isPlaceholder }) => {
  if (isPlaceholder || !destination?.href) {
    return {};
  }

  if (destination.type === 'internal') {
    return {
      as: Link,
      interactive: true,
      to: destination.href,
    };
  }

  return {
    as: 'a',
    href: destination.href,
    interactive: true,
    rel: destination.opensInNewTab ? 'noopener noreferrer' : undefined,
    target: destination.opensInNewTab ? '_blank' : undefined,
  };
};

/**
 * Config-driven journal grid. Entries remain non-interactive until their
 * configured destination is ready for visitors.
 */
function LifestyleArticles({ articles, content }) {
  const titleId = useId();

  return (
    <Section
      aria-labelledby={titleId}
      className="lifestyle-articles"
      containerSize="wide"
      spacing="lg"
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

      <ul className="lifestyle-articles__grid">
        {articles.map((article) => (
          <li key={article.id}>
            <Card
              {...getArticleLinkProps(article)}
              className="lifestyle-article-card"
              padding="sm"
            >
              <LifestyleMedia
                className="lifestyle-article-card__media"
                media={{
                  alt: article.alt,
                  isPlaceholder: article.isPlaceholder,
                  src: article.image,
                }}
              />
              <Stack className="lifestyle-article-card__content" gap="sm">
                <div className="lifestyle-article-card__meta">
                  <Caption as="span" tone="accent">
                    {article.category}
                  </Caption>
                  <Caption as="span" tone="muted">
                    {article.readTime}
                  </Caption>
                </div>
                <Heading level={3} size="2xl">
                  {article.title}
                </Heading>
                <Text leading="relaxed" tone="muted">
                  {article.excerpt}
                </Text>
              </Stack>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}

LifestyleArticles.propTypes = {
  articles: PropTypes.arrayOf(
    PropTypes.shape({
      alt: PropTypes.string.isRequired,
      category: PropTypes.string.isRequired,
      description: PropTypes.string,
      destination: PropTypes.shape({
        href: PropTypes.string,
        opensInNewTab: PropTypes.bool,
        type: PropTypes.string,
      }),
      excerpt: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
      image: PropTypes.string,
      isPlaceholder: PropTypes.bool,
      readTime: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
    })
  ).isRequired,
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default LifestyleArticles;
