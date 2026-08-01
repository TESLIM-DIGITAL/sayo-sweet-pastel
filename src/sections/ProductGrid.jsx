import ProductCard from '../components/resources/ProductCard';

import { products } from '../config/resources';
import { shopContent } from '../config/shop';

import Section from '../components/ui/Section';
import Stack from '../components/ui/Stack';

import Heading from '../components/typography/Heading';
import Label from '../components/typography/Label';
import Text from '../components/typography/Text';

function ProductGrid() {
  const hasProducts = products.length > 0;

  return (
    <Section
      aria-labelledby="shop-products-heading"
      className="shop-products"
      spacing="lg"
    >
      <Stack
        className="shop-products__header"
        gap="sm"
      >
        <Label as="p">
          {shopContent.header.eyebrow}
        </Label>

        <Heading
          id="shop-products-heading"
          level={1}
        >
          {shopContent.header.title}
        </Heading>

        <Text
          size="lg"
          tone="muted"
        >
          {shopContent.header.description}
        </Text>
      </Stack>

      {hasProducts ? (
        <div
          className="product-grid"
          role="list"
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <Stack
          className="shop-products__empty"
          align="center"
          gap="sm"
        >
          <Heading level={2}>
            {shopContent.emptyState.title}
          </Heading>

          <Text
            align="center"
            tone="muted"
          >
            {shopContent.emptyState.description}
          </Text>
        </Stack>
      )}
    </Section>
  );
}

export default ProductGrid;