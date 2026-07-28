import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

/**
 * Surface primitive for grouping related content and actions.
 * Choose an interactive semantic element through `as` when the whole card is
 * an action or destination.
 */
function Card({
  as: Component = 'article',
  children,
  className,
  interactive = false,
  padding = 'md',
  variant = 'default',
  ...rest
}) {
  return (
    <Component
      {...rest}
      className={cn(
        'card',
        `card--${variant}`,
        `card--padding-${padding}`,
        { 'card--interactive': interactive },
        className
      )}
    >
      {children}
    </Component>
  );
}

Card.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  interactive: PropTypes.bool,
  padding: PropTypes.oneOf(['none', 'sm', 'md', 'lg']),
  variant: PropTypes.oneOf(['default', 'muted', 'accent', 'outlined']),
};

export default Card;
