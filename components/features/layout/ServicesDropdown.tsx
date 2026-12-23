'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SERVICE_LINKS, isServicesRoute } from './navLinks';

/**
 * Desktop "Services" navigation item with a dropdown listing the service
 * routes. Opens on hover (and on keyboard activation) and closes on mouse
 * leave, outside click, Escape, focus leaving the menu, or link selection.
 */
export function ServicesDropdown() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hoverOpenedRef = useRef(false);
  const focusOnOpenRef = useRef(false);

  useEffect(() => {
    if (!open) return;

    function closeMenu() {
      hoverOpenedRef.current = false;
      setOpen(false);
    }

    function handlePointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeMenu();
        triggerRef.current?.focus();
      }
    }

    function handleFocusIn(event: FocusEvent) {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', handleFocusIn);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !focusOnOpenRef.current) return;
    focusOnOpenRef.current = false;
    menuRef.current?.querySelector<HTMLAnchorElement>('[role="menuitem"]')?.focus();
  }, [open]);

  function handleMouseEnter() {
    if (open) return;
    hoverOpenedRef.current = true;
    setOpen(true);
  }

  function handleMouseLeave() {
    hoverOpenedRef.current = false;
    setOpen(false);
  }

  function handleTriggerClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0) {
      // Keyboard activation (Enter/Space): toggle and focus the first item on open.
      if (!open) focusOnOpenRef.current = true;
      setOpen((value) => !value);
      return;
    }

    // A mouse click shouldn't close a menu that hover just opened; touch taps
    // still toggle because they don't fire a preceding mouse enter.
    if (hoverOpenedRef.current) return;
    setOpen((value) => !value);
  }

  function handleTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) focusOnOpenRef.current = true;
      setOpen(true);
    }
  }

  function handleMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]') ?? []
    );
    if (items.length === 0) return;

    event.preventDefault();
    const currentIndex = items.indexOf(document.activeElement as HTMLAnchorElement);
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (currentIndex + direction + items.length) % items.length;
    items[nextIndex].focus();
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="services-menu"
        className={`flex min-h-11 items-center gap-1 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          isServicesRoute(pathname) ? 'font-medium text-accent' : 'text-white/70 hover:text-white'
        }`}
      >
        Services
        <span
          className={`material-symbols-outlined text-lg transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <div
            ref={menuRef}
            id="services-menu"
            role="menu"
            aria-label="Services"
            onKeyDown={handleMenuKeyDown}
            className="w-56 rounded-xl border border-white/10 bg-[#1C1A14] p-2 shadow-2xl"
          >
            <ul className="py-1">
              {SERVICE_LINKS.map((service) => (
                <li key={service.href}>
                  <Link
                    role="menuitem"
                    href={service.href}
                    onClick={() => {
                      hoverOpenedRef.current = false;
                      setOpen(false);
                    }}
                    aria-current={pathname === service.href ? 'page' : undefined}
                    className={`flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors ${
                      pathname === service.href
                        ? 'font-medium text-accent'
                        : 'text-white/80 hover:bg-white/5 hover:text-accent'
                    }`}
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
