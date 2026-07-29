import { useId } from 'react';
import { Link } from 'react-router-dom';

import HomeMedia from '../components/resources/HomeMedia';
import Caption from '../components/typography/Caption';
import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';
import { homeContent } from '../config/home';
import { instagramReels, lifestyleArticles } from '../config/lifestyle';

const articlesById = new Map(
  lifestyleArticles.map((article) => [article.id, article])
);
const reelsById = new Map(instagramReels.map((reel) => [reel.id, reel]));

const getCardLinkProps = (destination, isPlaceholder) => {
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
 * Editorial and Reel preview resolved from configured IDs. Cards only become
 * links once their configured content is no longer a placeholder and has a
 * valid destination.
 */
function LifestylePreview() {
  const titleId = useId();
  const articlesTitleId = useId();
  const reelsTitleId = useId();
  const { lifestylePreview } = homeContent;
  const selectedArticles = lifestylePreview.articleIds
    .map((articleId) => articlesById.get(articleId))
    .filter(Boolean);
  const selectedReels = lifestylePreview.reelIds
    .map((reelId) => reelsById.get(reelId))
    .filter(Boolean);

  return (
    <Section
      aria-labelledby={titleId}
      className="home-lifestyle"
      containerSize="wide"
      spacing="lg"
      tone="muted"
    >
      <div className="home-lifestyle__heading">
        <Stack as="header" className="home-section-heading" gap="sm">
          <Label as="p" tone="muted">
            {lifestylePreview.eyebrow}
          </Label>
          <Heading id={titleId} level={2}>
            {lifestylePreview.title}
          </Heading>
          <Text leading="relaxed" tone="muted">
            {lifestylePreview.description}
          </Text>
        </Stack>
        <Button as={Link} to={lifestylePreview.action.href} variant="text">
          {lifestylePreview.action.label}
        </Button>
      </div>

      <div className="home-lifestyle__layout">
        <section
          aria-labelledby={articlesTitleId}
          className="home-lifestyle__group"
        >
          <Heading id={articlesTitleId} level={3} size="3xl">
            {lifestylePreview.articlesHeading}
          </Heading>
          <ul className="home-lifestyle__articles">
            {selectedArticles.map((article) => (
              <li key={article.id}>
                <Card
                  {...getCardLinkProps(article.destination, article.isPlaceholder)}
                  className="home-editorial-card"
                  padding="sm"
                >
                  <HomeMedia
                    className="home-editorial-card__media"
                    media={{
                      alt: article.alt,
                      isPlaceholder: article.isPlaceholder,
                      src: article.image,
                    }}
                    showPlaceholderLabel={false}
                  />
                  <Stack className="home-editorial-card__content" gap="sm">
                    <div className="home-editorial-card__meta">
                      <Caption as="span" tone="accent">
                        {article.category}
                      </Caption>
                      <Caption as="span" tone="muted">
                        {article.readTime}
                      </Caption>
                    </div>
                    <Heading level={4} size="2xl">
                      {article.title}
                    </Heading>
                    <Text leading="relaxed" size="sm" tone="muted">
                      {article.excerpt}
                    </Text>
                  </Stack>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby={reelsTitleId} className="home-lifestyle__group">
          <Heading id={reelsTitleId} level={3} size="3xl">
            {lifestylePreview.reelsHeading}
          </Heading>
          <ul className="home-lifestyle__reels">
            {selectedReels.map((reel) => (
              <li key={reel.id}>
                <Card
                  {...getCardLinkProps(
                    {
                      href: reel.permalink,
                      opensInNewTab: reel.opensInNewTab,
                      type: 'external',
                    },
                    reel.isPlaceholder
                  )}
                  className="home-reel-card"
                  padding="sm"
                >
                  <HomeMedia
                    className="home-reel-card__media"
                    media={{
                      alt: reel.alt,
                      isPlaceholder: reel.isPlaceholder,
                      src: reel.thumbnail,
                    }}
                    showPlaceholderLabel={false}
                  />
                  <Stack className="home-reel-card__content" gap="sm">
                    <Heading level={4} size="2xl">
                      {reel.title}
                    </Heading>
                    <Text leading="relaxed" size="sm" tone="muted">
                      {reel.caption}
                    </Text>
                  </Stack>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Section>
  );
}

export default LifestylePreview;
