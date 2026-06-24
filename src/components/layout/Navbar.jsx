import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu } from 'lucide-react';
import { cn } from '../../lib/cn';
import Button from '../ui/Button';
import MobileMenu from './MobileMenu';
import { productNavGroups, navItems } from '../../data/navigation';
import logoSvg from '../../assets/logo/m-logo.svg';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  const isActive = (href) => location.pathname === href;
  const isProductsPage = location.pathname.startsWith('/products');

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-neutral-200">
        <nav className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logoSvg}
              alt="Agro Line"
              className="h-12 md:h-16 w-auto"
            />
            <span className="font-heading font-bold text-lg text-brand-blue-900">
              Agro Line
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            <NavLink to="/" active={isActive('/')}>
              Početna
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className={cn(
                  'flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  isProductsPage
                    ? 'text-brand-blue-600'
                    : 'text-neutral-700 hover:text-brand-blue-600',
                )}
              >
                Proizvodi
                <ChevronDown
                  size={16}
                  className={cn('transition-transform', dropdownOpen && 'rotate-180')}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl border border-neutral-200 shadow-lg p-2">
                  {productNavGroups.map((group) => (
                    <Link
                      key={group.href}
                      to={group.href}
                      onClick={() => setDropdownOpen(false)}
                      className={cn(
                        'block px-4 py-3 rounded-lg text-sm transition-colors',
                        isActive(group.href)
                          ? 'bg-brand-blue-100 text-brand-blue-600'
                          : 'hover:bg-neutral-100 text-neutral-700',
                      )}
                    >
                      <span className="font-medium">{group.label}</span>
                      <span className="block text-xs text-neutral-400 mt-0.5">
                        {group.description}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/partners" active={isActive('/partners')}>
              Partneri
            </NavLink>
            <NavLink to="/about" active={isActive('/about')}>
              O nama
            </NavLink>
          </div>

          <div className="hidden lg:block">
            <Button to="/contact" variant="primary">
              Kontaktirajte nas
            </Button>
          </div>

          <button
            className="lg:hidden p-2 text-neutral-700"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function NavLink({ to, active, children }) {
  return (
    <Link
      to={to}
      className={cn(
        'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
        active ? 'text-brand-blue-600' : 'text-neutral-700 hover:text-brand-blue-600',
      )}
    >
      {children}
    </Link>
  );
}
