import { useEffect, useRef, useState } from 'react';

import MobileMenuButton from './MobileMenuButton';
import MobileNavigationDrawer from './MobileNavigationDrawer';

/**
 * Owns the responsive mobile navigation state.
 *
 * Responsibilities:
 * - Own open/closed state
 * - Toggle the mobile menu
 * - Lock body scrolling while the menu is open
 * - Handle Escape key dismissal
 * - Manage keyboard focus
 * - Connect the button and drawer
 *
 * Deferred:
 * - Checkout submenu interactions
 * - Focus trapping
 */
function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const handleToggle = () => {
    setIsOpen((previous) => !previous);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  /**
   * Prevent background scrolling while the drawer is open.
   */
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

  /**
   * Close the drawer when Escape is pressed.
   */
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  /**
   * Manage keyboard focus.
   *
   * When the drawer opens:
   * - Move focus to the first interactive element inside it.
   *
   * When it closes:
   * - Return focus to the hamburger button.
   */
  useEffect(() => {
    if (isOpen) {
      const firstFocusable = drawerRef.current?.querySelector(
        'a, button, [tabindex]:not([tabindex="-1"])'
      );

      firstFocusable?.focus();
    } else {
      menuButtonRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <div className="site-header__mobile-navigation">
      <MobileMenuButton
        ref={menuButtonRef}
        isOpen={isOpen}
        onClick={handleToggle}
      />

      <MobileNavigationDrawer
        ref={drawerRef}
        isOpen={isOpen}
        onClose={handleClose}
      />
    </div>
  );
}

export default MobileNavigation;