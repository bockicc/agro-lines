import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import useScrollLock from '../../hooks/useScrollLock';
import { cn } from '../../lib/cn';
import { productNavGroups } from '../../data/navigation';

export default function MobileMenu({ open, onClose }) {
  const location = useLocation();

  useScrollLock(open);

  const isActive = (href) => location.pathname === href;

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          <div className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-xl">
            <div className="flex items-center justify-between px-6 h-20 border-b border-neutral-200">
              <span className="font-heading font-bold text-lg text-brand-blue-900">Meni</span>
              <button
                onClick={onClose}
                className="p-2 text-neutral-700 hover:text-neutral-900"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <div className="px-6 py-4 space-y-1 overflow-y-auto max-h-[calc(100vh-5rem)]">
              <MobileLink
                to="/"
                active={isActive('/')}
                onClick={onClose}
              >
                Početna
              </MobileLink>

              <div className="pt-4 pb-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  Proizvodi
                </span>
              </div>

              {productNavGroups.map((group) => (
                <MobileLink
                  key={group.href}
                  to={group.href}
                  active={isActive(group.href)}
                  onClick={onClose}
                >
                  <span className="font-medium">{group.label}</span>
                  <span className="block text-xs text-neutral-400 mt-0.5">
                    {group.description}
                  </span>
                </MobileLink>
              ))}

              <div className="pt-4 border-t border-neutral-100">
                <MobileLink
                  to="/partners"
                  active={isActive('/partners')}
                  onClick={onClose}
                >
                  Partneri
                </MobileLink>
                <MobileLink
                  to="/about"
                  active={isActive('/about')}
                  onClick={onClose}
                >
                  O nama
                </MobileLink>
                <MobileLink
                  to="/contact"
                  active={isActive('/contact')}
                  onClick={onClose}
                >
                  Kontakt
                </MobileLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function MobileLink({ to, active, onClick, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        'block px-4 py-3 rounded-lg text-sm transition-colors',
        active
          ? 'bg-brand-blue-100 text-brand-blue-600'
          : 'text-neutral-700 hover:bg-neutral-100',
      )}
    >
      {children}
    </Link>
  );
}
