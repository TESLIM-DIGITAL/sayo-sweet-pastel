import Container from '../ui/Container';
import { site } from '../../config/site';

/**
 * ============================================================================
 * SAYO SWEET PASTEL
 * Global Footer
 * ============================================================================
 *
 * A minimal, configuration-driven footer shared across the application.
 *
 * Content is intentionally sourced from src/config/site.js so branding changes
 * never require edits to this component.
 */
function Footer() {
  const { footer } = site;

  return (
    <footer className="site-footer" role="contentinfo">
      <Container
        className="site-footer__container"
        size="wide"
      >
        <div className="site-footer__content">
          <p className="site-footer__copyright">
            {footer.copyright}
          </p>

          <img
            className="site-footer__developer-logo"
            src={footer.developer.logo.src}
            alt={footer.developer.logo.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      </Container>
    </footer>
  );
}

export default Footer;