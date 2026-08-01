import PropTypes from 'prop-types';

import Card from '../ui/Card';
import Heading from '../typography/Heading';
import Text from '../typography/Text';
import Caption from '../typography/Caption';

/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Product Card
 * ============================================================================
 *
 * Reusable presentation component for a single catalog item.
 *
 * This component intentionally contains no catalog lookups or business logic.
 * It simply renders the product object supplied to it.
 */

const currencyFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

function ProductCard({ product }) {
  const {
    name,
    category,
    description,
    price,
    image,
    alt,
    isPlaceholder,
    available,
    availabilityLabel,
  } = product;

  return (
    <Card
      className="product-card"
      padding="lg"
    >
      <div className="product-card__media">
        {isPlaceholder ? (
          <div
            className="product-card__placeholder"
            aria-label={alt}
            role="img"
          >
            <Caption tone="muted">
              Product image coming soon
            </Caption>
          </div>
        ) : (
          <img
            className="product-card__image"
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>

      <div className="product-card__content">
        <Caption
          as="p"
          className="product-card__category"
          tone="accent"
        >
          {category}
        </Caption>

        <Heading
          className="product-card__title"
          level={3}
          size="2xl"
        >
          {name}
        </Heading>

        <Text
          className="product-card__description"
          tone="muted"
        >
          {description}
        </Text>

        <Text
          className="product-card__price"
          weight="semibold"
        >
          {currencyFormatter.format(price)}
        </Text>

        {!available && availabilityLabel ? (
          <Caption
            className="product-card__availability"
            tone="accent"
          >
            {availabilityLabel}
          </Caption>
        ) : null}
      </div>
    </Card>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    isPlaceholder: PropTypes.bool.isRequired,
    featured: PropTypes.bool,
    available: PropTypes.bool.isRequired,
    availabilityLabel: PropTypes.string,
  }).isRequired,
};

export default ProductCard;