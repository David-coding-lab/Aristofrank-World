'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MOBILE_MENU_LINKS, SERVICE_SUB_LINKS, isServicesRoute } from './navLinks';

interface MobileNavMenuProps {
  isSignedIn: boolean;
}

/**
 * Mobile hamburger menu. The Services item links to the services landing page
 * and exposes an expandable list of the individual service routes.
 */
export function MobileNavMenu({ isSignedIn }: MobileNavMenuProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  function toggleMenu() {
    setMenuOpen((open) => {
      if (open) setServicesOpen(false);
      return !open;
    });
  }

  const servicesActive = isServicesRoute(pathname);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={toggleMenu}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        className="flex min-h-11 min-w-11 items-center justify-center text-white transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span className="material-symbols-outlined text-2xl" aria-hidden="true">
          {menuOpen ? 'close' : 'menu'}
        </span>
      </button>

      {menuOpen && (
        <div
          role="menu"
          aria-label="Site menu"
          className="absolute right-0 top-full z-50 mt-3 max-h-[calc(100dvh-6rem)] w-52 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-white/10 bg-[#1C1A14] p-2 shadow-2xl"
        >
          <ul className="py-1">
            {MOBILE_MENU_LINKS.map((item) =>
              item.href === '/services' ? (
                <li key={item.href}>
                  <div className="flex items-center">
                    <Link
                      role="menuitem"
                      href={item.href}
                      onClick={closeMenu}
                      className={`flex min-h-11 flex-1 items-center px-4 text-sm transition-colors ${
                        servicesActive
                          ? 'font-medium text-accent'
                          : 'text-white/80 hover:text-accent'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((open) => !open)}
                      aria-expanded={servicesOpen}
                      aria-controls="mobile-services-menu"
                      aria-label={servicesOpen ? 'Hide services list' : 'Show services list'}
                      className="flex min-h-11 min-w-11 items-center justify-center text-white/70 transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span
                        className={`material-symbols-outlined text-lg transition-transform ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                  </div>

                  {servicesOpen && (
                    <ul
                      id="mobile-services-menu"
                      className="mb-1 ml-4 space-y-0.5 border-l border-white/10 pl-2"
                    >
                      {SERVICE_SUB_LINKS.map((service) => (
                        <li key={service.href}>
                          <Link
                            role="menuitem"
                            href={service.href}
                            onClick={closeMenu}
                            aria-current={pathname === service.href ? 'page' : undefined}
                            className={`flex min-h-11 items-center px-3 text-sm transition-colors ${
                              pathname === service.href
                                ? 'font-medium text-accent'
                                : 'text-white/70 hover:text-accent'
                            }`}
                          >
                            {service.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    role="menuitem"
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-11 items-center justify-between px-4 text-sm text-white/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          {!isSignedIn && (
            <div className="mt-1 border-t border-white/10 p-2 pt-2">
              <Link
                href="/sign-in"
                onClick={closeMenu}
                className="flex min-h-11 items-center px-2 text-sm text-white/80 transition-colors hover:text-accent"
              >
                Log in
              </Link>
              <Link
                href="/sign-up"
                onClick={closeMenu}
                className="mt-1 flex min-h-11 items-center justify-center rounded-xl bg-accent px-4 text-sm font-semibold text-primary"
              >
                Create account
              </Link>
            </div>
          )}

          <div className="p-2 pt-1">
            <Link
              href="/contact-us"
              onClick={closeMenu}
              className="flex min-h-11 w-full items-center justify-center rounded-xl bg-accent text-sm font-semibold text-primary"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
