import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

/**
 * Form and metadata label with an optional visual required indicator.
 * Pass `htmlFor` when it labels a form control.
 */
function Label({
  as: Component = 'label',
  children,
  className,
  required = false,
  tone = 'default',
  ...rest
}) {
  return (
    <Component {...rest} className={cn('label', `label--${tone}`, className)}>
      {children}
      {required ? (
        <span aria-hidden="true" className="label__required">
          {' *'}
        </span>
      ) : null}
    </Component>
  );
}

Label.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  required: PropTypes.bool,
  tone: PropTypes.oneOf(['default', 'muted']),
};

export default Label;
