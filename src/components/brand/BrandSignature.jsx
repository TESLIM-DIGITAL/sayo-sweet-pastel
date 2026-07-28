import PropTypes from 'prop-types';

import { brand } from '../../config/brand';
import { cn } from '../../lib/cn';

/**
 * Founder-signature placeholder for personal brand moments such as a note or
 * editorial sign-off. It is intentionally text based until brand artwork is
 * commissioned.
 */
function BrandSignature({ as: Component = 'span', className }) {
  return (
    <Component className={cn('brand-signature', className)}>
      {brand.owner}
    </Component>
  );
}

BrandSignature.propTypes = {
  as: PropTypes.elementType,
  className: PropTypes.string,
};

export default BrandSignature;
