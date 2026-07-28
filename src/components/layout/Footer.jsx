import { NavLink } from 'react-router-dom';

import { navigation } from '../../config/navigation';
import { site } from '../../config/site';

function Footer() {
  const footerNavigation = navigation.filter(
    (item) => item.showInFooter && item.type !== 'external'
  );

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-slate-200 bg-slate-50"
      role="contentinfo"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-12 md:flex-row md:justify-between">
        <section
          aria-labelledby="footer-brand-heading"
          className="max-w-sm"
        >
          <h2
            id="footer-brand-heading"
            className="text-lg font-semibold tracking-wide text-slate-900"
          >
            {site.brand.name}
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            {site.brand.tagline}
          </p>
        </section>

        <nav aria-labelledby="footer-navigation-heading">
          <h2
            id="footer-navigation-heading"
            className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-900"
          >
            Navigation
          </h2>

          <ul className="space-y-3">
            {footerNavigation.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    [
                      'text-sm transition-colors duration-200',
                      isActive
                        ? 'text-pink-600'
                        : 'text-slate-600 hover:text-pink-600',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="footer-contact-heading">
          <h2
            id="footer-contact-heading"
            className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-900"
          >
            Contact
          </h2>

          <ul className="space-y-3">
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="text-sm text-slate-600 transition-colors duration-200 hover:text-pink-600"
              >
                {site.contact.email}
              </a>
            </li>

            <li>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-600 transition-colors duration-200 hover:text-pink-600"
                aria-label="Visit our Instagram profile"
              >
                Instagram
              </a>
            </li>
          </ul>
        </section>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center md:flex-row md:text-left">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} {site.legal.copyrightOwner}.{' '}
            {site.legal.rights}
          </p>

          <p className="text-sm text-slate-500">
            Crafted with care in Nigeria.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;