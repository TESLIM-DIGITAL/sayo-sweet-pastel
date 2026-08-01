import { forwardRef } from 'react';
import PropTypes from 'prop-types';

/**
 * Mobile navigation toggle.
 *
 * This component is intentionally stateless.
 * It only renders the accessible hamburger button and delegates
 * all behaviour to its parent component.
 *
 * The forwarded ref allows the parent component to restore keyboard
 * focus to the toggle button when the navigation drawer closes.
 */
const MobileMenuButton = forwardRef(function MobileMenuButton(
  {
    isOpen,
    onClick,
    controls = 'mobile-navigation-drawer',
  },
  ref
) {
  return (
    <button
      ref={ref}
      type="button"
      className="site-header__menu-button"
      aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={isOpen}
      aria-controls={controls}
      onClick={onClick}
    >
      <span
        className={`site-header__menu-icon${isOpen ? ' is-open' : ''}`}
        aria-hidden="true"
      >
        <span className="site-header__menu-line" />
        <span className="site-header__menu-line" />
        <span className="site-header__menu-line" />
      </span>
    </button>
  );
});

MobileMenuButton.propTypes = {
  controls: PropTypes.string,
  isOpen: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default MobileMenuButton;