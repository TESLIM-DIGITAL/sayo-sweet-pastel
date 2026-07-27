import { NavLink } from 'react-router-dom';

import { navigation } from '../../config/navigation';

function Header() {
  const headerNavigation = navigation.filter(
    (item) => item.showInHeader && item.type !== 'external'
  );

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
        <NavLink
          to="/"
          className="text-lg font-semibold tracking-wide text-slate-900 transition-colors hover:text-pink-600"
          aria-label="Sayo Sweet Pastel Home"
        >
          SAYO SWEET PASTEL
        </NavLink>

        <nav aria-label="Primary Navigation">
          <ul className="flex items-center gap-6">
            {headerNavigation.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    [
                      'text-sm font-medium transition-colors duration-200',
                      isActive
                        ? 'text-pink-600'
                        : 'text-slate-700 hover:text-pink-600',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;