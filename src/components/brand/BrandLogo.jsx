import PropTypes from 'prop-types';

import { brand } from '../../config/brand';
import { cn } from '../../lib/cn';

/**
 * Text-only monogram placeholder for the future graphic logo asset.
 * It can be replaced later without changing consuming layouts.
 */
function BrandLogo({ className, decorative = false }) {
  return (
    <span
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `${brand.name} monogram`}
      className={cn('brand-logo', className)}
      role={decorative ? undefined : 'img'}
    >
      {brand.shortName}
    </span>
  );
}

BrandLogo.propTypes = {
  className: PropTypes.string,
  decorative: PropTypes.bool,
};

export default BrandLogo;
