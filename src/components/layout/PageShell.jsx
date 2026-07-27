import PropTypes from 'prop-types';

import Header from './Header';
import Footer from './Footer';

function PageShell({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900 focus:shadow-lg"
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