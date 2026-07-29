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
import { brand } from '../config/brand';
import { homeContent } from '../config/home';
import { productCategories, products } from '../config/resources';

const currencyFormatter = new Intl.NumberFormat(brand.locale, {
  currency: brand.currency,
  maximumFractionDigits: 0,
  style: 'currency',
});

const productCategoriesById = new Map(
  productCategories.map((category) => [category.id, category])
);

/**
 * Homepage product preview resolved from configured IDs rather than copied
 * catalog objects, keeping the catalog as the sole product source of truth.
 */
function FeaturedProducts() {
  const titleId = useId();
  const { featuredProducts } = homeContent;
  const productsById = new Map(products.map((product) => [product.id, product]));
  const selectedProducts = featuredProducts.productIds
    .map((productId) => productsById.get(productId))
    .filter(Boolean);

  return (
    <Section
      aria-labelledby={titleId}
      className="home-featured-products"
      containerSize="wide"
      spacing="lg"
    >
      <div className="home-featured-products__heading">
        <Stack as="header" className="home-section-heading" gap="sm">
          <Label as="p" tone="muted">
            {featuredProducts.eyebrow}
          </Label>
          <Heading id={titleId} level={2}>
            {featuredProducts.title}
          </Heading>
          <Text leading="relaxed" tone="muted">
            {featuredProducts.description}
          </Text>
        </Stack>
        <Button as={Link} to={featuredProducts.action.href} variant="text">
          {featuredProducts.action.label}
        </Button>
      </div>

      <ul className="home-featured-products__grid">
        {selectedProducts.map((product) => (
          <li key={product.id}>
            <Card className="home-product-card" padding="sm">
              <HomeMedia
                className="home-product-card__media"
                media={{
                  alt: product.alt,
                  isPlaceholder: product.isPlaceholder,
                  src: product.image,
                }}
                showPlaceholderLabel={false}
              />
              <Stack className="home-product-card__content" gap="sm">
                <div className="home-product-card__meta">
                  <Caption as="span" tone="muted">
                    {productCategoriesById.get(product.category)?.label}
                  </Caption>
                  <Caption as="span" tone="accent">
                    {currencyFormatter.format(product.price)}
                  </Caption>
                </div>
                <Heading level={3} size="2xl">
                  {product.name}
                </Heading>
                <Text leading="relaxed" size="sm" tone="muted">
                  {product.description}
                </Text>
                <Caption
                  as="p"
                  className="home-product-card__availability"
                  tone="accent"
                >
                  {product.availabilityLabel}
                </Caption>
              </Stack>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default FeaturedProducts;
