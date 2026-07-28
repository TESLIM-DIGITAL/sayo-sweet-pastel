import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

/**
 * Centers page content and constrains its readable measure.
 * The selected size maps to layout tokens, keeping page widths consistent.
 */
function Container({
  as: Component = 'div',
  children,
  className,
  size = 'default',
  ...rest
}) {
  return (
    <Component
      {...rest}
      className={cn('container', `container--${size}`, className)}
    >
      {children}
    </Component>
  );
}

Container.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  size: PropTypes.oneOf(['narrow', 'default', 'wide', 'full']),
};

export default Container;
