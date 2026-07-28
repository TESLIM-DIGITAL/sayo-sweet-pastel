import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';
import Text from './Text';

/**
 * Small supporting text for image descriptions, timestamps, and other
 * secondary context. It composes the shared Text primitive rather than
 * maintaining a separate type scale.
 */
function Caption({ as = 'p', children, className, tone = 'soft', ...rest }) {
  return (
    <Text
      {...rest}
      as={as}
      className={cn('caption', className)}
      size="sm"
      tone={tone}
    >
      {children}
    </Text>
  );
}

Caption.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  tone: PropTypes.oneOf(['default', 'muted', 'soft', 'accent']),
};

export default Caption;
