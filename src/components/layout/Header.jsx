import { NavLink } from 'react-router-dom';

import BrandWordmark from '../brand/BrandWordmark';
import DesktopNavigation from './DesktopNavigation';
import MobileNavigation from './MobileNavigation';
import { brand } from '../../config/brand';
import Container from '../ui/Container';

/**
 * Application-level header.
 *
 * The header is responsible only for composing the global shell.
 *
 * Navigation rendering is delegated to dedicated components:
 *
 * - DesktopNavigation
 * - MobileNavigation
 *
 * This keeps the shell simple while allowing each navigation
 * experience to evolve independently.
 */
function Header() {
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

        <DesktopNavigation />

        <MobileNavigation />
      </Container>
    </header>
  );
}

export default Header;