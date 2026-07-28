import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

/**
 * Flex layout primitive for arranging related elements with token-based gaps.
 * It is intentionally unopinionated about the semantics of its children.
 */
function Stack({
  align = 'stretch',
  as: Component = 'div',
  children,
  className,
  direction = 'vertical',
  gap = 'md',
  justify = 'start',
  wrap = false,
  ...rest
}) {
  return (
    <Component
      {...rest}
      className={cn(
        'stack',
        `stack--${direction}`,
        `stack--gap-${gap}`,
        `stack--align-${align}`,
        `stack--justify-${justify}`,
        { 'stack--wrap': wrap },
        className
      )}
    >
      {children}
    </Component>
  );
}

Stack.propTypes = {
  align: PropTypes.oneOf(['start', 'center', 'end', 'stretch', 'baseline']),
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  direction: PropTypes.oneOf(['vertical', 'horizontal']),
  gap: PropTypes.oneOf(['none', 'xs', 'sm', 'md', 'lg', 'xl']),
  justify: PropTypes.oneOf(['start', 'center', 'end', 'between']),
  wrap: PropTypes.bool,
};

export default Stack;
