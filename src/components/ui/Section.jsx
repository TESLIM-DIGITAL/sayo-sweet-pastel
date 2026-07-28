import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';
import Container from './Container';

/**
 * Page-level content band with consistent vertical rhythm and an optional
 * centered container. It deliberately does not render a page landmark.
 */
function Section({
  as: Component = 'section',
  children,
  className,
  contained = true,
  containerSize = 'default',
  spacing = 'md',
  tone = 'default',
  ...rest
}) {
  const content = contained ? (
    <Container size={containerSize}>{children}</Container>
  ) : (
    children
  );

  return (
    <Component
      {...rest}
      className={cn(
        'section',
        `section--${spacing}`,
        `section--${tone}`,
        className
      )}
    >
      {content}
    </Component>
  );
}

Section.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  contained: PropTypes.bool,
  containerSize: PropTypes.oneOf(['narrow', 'default', 'wide', 'full']),
  spacing: PropTypes.oneOf(['none', 'sm', 'md', 'lg']),
  tone: PropTypes.oneOf(['default', 'muted', 'accent']),
};

export default Section;
