import PropTypes from 'prop-types';

import Header from './Header';
import Footer from './Footer';

function PageShell({ children }) {
  return (
    <div className="page-shell">
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>

      <Header />

      {children}

      <Footer />
    </div>
  );
}

PageShell.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PageShell;
