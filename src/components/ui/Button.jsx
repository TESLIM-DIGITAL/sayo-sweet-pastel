import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

/**
 * Action control with consistent visual, loading, and disabled states.
 * Use `as` for routing or external-link actions while preserving button styles.
 */
function Button({
  as: Component = 'button',
  children,
  className,
  disabled = false,
  fullWidth = false,
  loading = false,
  loadingLabel = 'Loading',
  onClick,
  size = 'md',
  tabIndex,
  type = 'button',
  variant = 'primary',
  ...rest
}) {
  const isNativeButton = Component === 'button';
  const isDisabled = disabled || loading;

  const handleClick = (event) => {
    if (isDisabled && !isNativeButton) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
  };

  return (
    <Component
      {...rest}
      {...(isNativeButton ? { disabled: isDisabled, type } : {})}
      aria-busy={loading || undefined}
      aria-disabled={!isNativeButton && isDisabled ? true : undefined}
      className={cn(
        'button',
        `button--${variant}`,
        `button--${size}`,
        {
          'button--full-width': fullWidth,
          'button--loading': loading,
        },
        className
      )}
      onClick={handleClick}
      tabIndex={!isNativeButton && isDisabled ? -1 : tabIndex}
    >
      {loading ? loadingLabel : children}
    </Component>
  );
}

Button.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  fullWidth: PropTypes.bool,
  loading: PropTypes.bool,
  loadingLabel: PropTypes.string,
  onClick: PropTypes.func,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  tabIndex: PropTypes.number,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'text']),
};

export default Button;
