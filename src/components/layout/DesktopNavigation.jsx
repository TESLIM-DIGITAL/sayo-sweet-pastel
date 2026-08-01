import { NavLink } from 'react-router-dom';

import { navigation } from '../../config/navigation';

/**
 * Desktop primary navigation.
 *
 * This component is intentionally stateless and presentation-only.
 * It consumes the shared navigation configuration and renders only
 * the top-level navigation items intended for the application header.
 *
 * Nested navigation items (children) are intentionally ignored during
 * Milestone B2. They will be rendered in a future milestone once the
 * responsive navigation interactions are introduced.
 */
function DesktopNavigation() {
  const headerNavigation = navigation.filter(
    (item) => item.showInHeader && item.type !== 'external'
  );

  return (
    <nav
      className="site-header__desktop-navigation"
      aria-label="Primary navigation"
    >
      <ul className="site-header__navigation">
        {headerNavigation.map((item) => (
          <li key={item.id} className="site-header__navigation-item">
            <NavLink
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `site-header__link${isActive ? ' is-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default DesktopNavigation;