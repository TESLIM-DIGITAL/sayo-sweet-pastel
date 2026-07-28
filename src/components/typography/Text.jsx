import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

/**
 * Body-copy primitive for paragraphs and other supporting prose.
 * The `as` prop allows semantic exceptions such as a list item or a span
 * without bypassing the shared type scale.
 */
function Text({
  align = 'left',
  as: Component = 'p',
  children,
  className,
  leading = 'normal',
  size = 'md',
  tone = 'default',
  weight = 'regular',
  ...rest
}) {
  return (
    <Component
      {...rest}
      className={cn(
        'text',
        `text--${size}`,
        `text--${tone}`,
        `text--weight-${weight}`,
        `text--leading-${leading}`,
        `text--align-${align}`,
        className
      )}
    >
      {children}
    </Component>
  );
}

Text.propTypes = {
  align: PropTypes.oneOf(['left', 'center', 'right']),
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  leading: PropTypes.oneOf(['normal', 'relaxed']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  tone: PropTypes.oneOf(['default', 'muted', 'soft', 'accent']),
  weight: PropTypes.oneOf(['regular', 'medium', 'semibold']),
};

export default Text;
