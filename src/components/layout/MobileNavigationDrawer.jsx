import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

import { navigation } from '../../config/navigation';

/**
 * Mobile navigation drawer.
 *
 * Responsibilities:
 * - Render the backdrop overlay
 * - Render the off-canvas drawer
 * - Render the primary mobile navigation
 *
 * Deferred to Milestone B3:
 * - Escape key support
 * - Focus trapping
 * - Checkout submenu
 * - Keyboard navigation enhancements
 */
function MobileNavigationDrawer({ isOpen, onClose }) {
  const headerNavigation = navigation.filter(
    (item) => item.showInHeader && item.type !== 'external'
  );

  return (
    <>
      <button
        type="button"
        className={`site-header__overlay${isOpen ? ' is-visible' : ''}`}
        aria-hidden={!isOpen}
        aria-label="Close navigation menu"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="mobile-navigation-drawer"
        className={`site-header__drawer${isOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <nav aria-label="Mobile primary navigation">
          <ul className="site-header__drawer-navigation">
            {headerNavigation.map((item) => (
              <li
                key={item.id}
                className="site-header__drawer-navigation-item"
              >
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `site-header__drawer-link${
                      isActive ? ' is-active' : ''
                    }`
                  }
                  onClick={onClose}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

MobileNavigationDrawer.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default MobileNavigationDrawer;