import PropTypes from 'prop-types';

import { brand } from '../../config/brand';
import { cn } from '../../lib/cn';

/**
 * Brand-name placeholder that keeps the header and other layouts independent
 * from the eventual wordmark asset.
 */
function BrandWordmark({ as: Component = 'span', className }) {
  return (
    <Component className={cn('brand-wordmark', className)}>
      {brand.name}
    </Component>
  );
}

BrandWordmark.propTypes = {
  as: PropTypes.elementType,
  className: PropTypes.string,
};

export default BrandWordmark;
