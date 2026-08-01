import { useEffect, useState } from 'react';

import MobileMenuButton from './MobileMenuButton';
import MobileNavigationDrawer from './MobileNavigationDrawer';

/**
 * Owns the responsive mobile navigation state.
 *
 * This component coordinates the mobile navigation experience while
 * keeping rendering concerns delegated to child components.
 *
 * Responsibilities:
 * - Own open/closed state
 * - Toggle the mobile menu
 * - Lock body scrolling while the menu is open
 * - Connect the button and drawer
 *
 * Deliberately excluded from this milestone:
 * - Escape key support
 * - Click-outside handling
 * - Focus management
 * - Close-on-navigation
 * - Nested submenu interactions
 */
function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((previous) => !previous);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const { body } = document;
    const previousOverflow = body.style.overflow;

    if (isOpen) {
      body.style.overflow = 'hidden';
    }

    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
  <div className="site-header__mobile-navigation">
    <MobileMenuButton
      isOpen={isOpen}
      onClick={handleToggle}
    />

    <MobileNavigationDrawer
      isOpen={isOpen}
      onClose={handleClose}
    />
  </div>
  );
}

export default MobileNavigation;