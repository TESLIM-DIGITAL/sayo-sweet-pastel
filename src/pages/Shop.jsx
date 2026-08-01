import ProductGrid from '../sections/ProductGrid';

/**
 * Shop page composition.
 *
 * Owns only the page landmark and section composition.
 * Product data, editorial copy, and presentation remain delegated to the
 * configuration layer and reusable sections.
 */
function Shop() {
  return (
    <main id="main-content">
      <ProductGrid />
    </main>
  );
}

export default Shop;