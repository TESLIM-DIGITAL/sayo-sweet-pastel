import { forwardRef, useState } from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

import { navigation } from '../../config/navigation';

/**
 * Mobile navigation drawer.
 *
 * Responsibilities:
 * - Render the backdrop overlay
 * - Render the off-canvas drawer
 * - Render configuration-driven navigation
 * - Manage nested submenu expansion
 */
const MobileNavigationDrawer = forwardRef(function MobileNavigationDrawer(
  { isOpen, onClose },
  ref
) {
  const [expandedItemId, setExpandedItemId] = useState(null);

  const headerNavigation = navigation.filter(
    (item) => item.showInHeader && item.type !== 'external'
  );

  const handleSubmenuToggle = (itemId) => {
    setExpandedItemId((previous) =>
      previous === itemId ? null : itemId
    );
  };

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
        ref={ref}
        id="mobile-navigation-drawer"
        className={`site-header__drawer${isOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <nav aria-label="Mobile primary navigation">
          <ul className="site-header__drawer-navigation">
            {headerNavigation.map((item) => {
              const hasChildren =
                Array.isArray(item.children) && item.children.length > 0;

              const isExpanded = expandedItemId === item.id;

              return (
                <li
                  key={item.id}
                  className="site-header__drawer-navigation-item"
                >
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        className="site-header__drawer-link site-header__drawer-toggle"
                        aria-expanded={isExpanded}
                        aria-controls={`${item.id}-submenu`}
                        aria-haspopup="true"
                        onClick={() => handleSubmenuToggle(item.id)}
                      >
                        <span>{item.label}</span>

                        <span
                          className={`site-header__submenu-chevron${
                            isExpanded ? ' is-expanded' : ''
                          }`}
                          aria-hidden="true"
                        >
                          ▾
                        </span>
                      </button>

                      <ul
                        id={`${item.id}-submenu`}
                        className={`site-header__submenu${
                          isExpanded ? ' is-expanded' : ''
                        }`}
                      >
                        {item.children.map((child) => (
                          <li key={child.id}>
                            <NavLink
                              to={child.path}
                              className={({ isActive }) =>
                                `site-header__drawer-link site-header__drawer-sublink${
                                  isActive ? ' is-active' : ''
                                }`
                              }
                              onClick={onClose}
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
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
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
});

MobileNavigationDrawer.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default MobileNavigationDrawer;