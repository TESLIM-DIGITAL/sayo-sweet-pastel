import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

const elementsByLevel = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
  5: 'h5',
  6: 'h6',
};

const sizeByLevel = {
  1: '6xl',
  2: '5xl',
  3: '4xl',
  4: '3xl',
  5: '2xl',
  6: 'xl',
};

/**
 * Semantic heading with a visual scale independent of document hierarchy.
 * Set `level` to preserve the page outline and override `size` only when the
 * composition needs a different visual weight.
 */
function Heading({
  align = 'left',
  as,
  children,
  className,
  level = 2,
  size,
  tone = 'default',
  ...rest
}) {
  const Component = as || elementsByLevel[level];
  const resolvedSize = size || sizeByLevel[level];

  return (
    <Component
      {...rest}
      className={cn(
        'heading',
        `heading--${resolvedSize}`,
        `heading--${tone}`,
        `heading--align-${align}`,
        className
      )}
    >
      {children}
    </Component>
  );
}

Heading.propTypes = {
  align: PropTypes.oneOf(['left', 'center', 'right']),
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  level: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  size: PropTypes.oneOf(['xl', '2xl', '3xl', '4xl', '5xl', '6xl']),
  tone: PropTypes.oneOf(['default', 'muted', 'accent']),
};

export default Heading;
