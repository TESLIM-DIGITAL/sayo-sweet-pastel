import { NavLink } from 'react-router-dom';

import BrandWordmark from '../brand/BrandWordmark';
import { brand } from '../../config/brand';
import { navigation } from '../../config/navigation';
import Container from '../ui/Container';

/**
 * Application-level primary navigation. Its links remain configuration driven
 * while its structure stays independent from page content.
 */
function Header() {
  const headerNavigation = navigation.filter(
    (item) => item.showInHeader && item.type !== 'external'
  );

  return (
    <header className="site-header">
      <Container className="site-header__inner" size="wide">
        <NavLink
          to="/"
          aria-label={`${brand.name} home`}
          className="site-header__brand"
        >
          <BrandWordmark />
        </NavLink>

        <nav aria-label="Primary navigation">
          <ul className="site-header__navigation">
            {headerNavigation.map((item) => (
              <li key={item.id}>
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
      </Container>
    </header>
  );
}

export default Header;
