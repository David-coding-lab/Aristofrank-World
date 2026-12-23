'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AvatarMenu } from '@/components/features/auth/AvatarMenu';
import { BrandMark } from './BrandMark';
import { MobileNavMenu } from './MobileNavMenu';
import { NAV_LINKS } from './navLinks';
import { ServicesDropdown } from './ServicesDropdown';

interface SiteHeaderClientProps {
  user: {
    name: string;
    email: string;
    image?: string | null;
  } | null;
}

export function SiteHeaderClient({ user }: SiteHeaderClientProps) {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }

  const avatarUser = user
    ? {
        name: user.name,
        email: user.email,
        avatarUrl: user.image ?? undefined,
      }
    : null;

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-primary/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-screen-xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <BrandMark className="h-8 w-auto" />
          <span className="text-lg font-semibold tracking-tight text-white">Aristofrank World</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) =>
            link.href === '/services' ? (
              <ServicesDropdown key={link.href} />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive(link.href)
                    ? 'text-sm font-medium text-accent'
                    : 'text-sm text-white/70 transition-colors hover:text-white'
                }
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {avatarUser ? (
            <AvatarMenu user={avatarUser} />
          ) : (
            <>
              <Link
                href="/sign-in"
                className="text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Log in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex min-h-10 items-center rounded-full bg-accent px-4 text-sm font-semibold text-primary transition-colors hover:bg-white"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          {avatarUser && <AvatarMenu user={avatarUser} />}
          <MobileNavMenu isSignedIn={Boolean(avatarUser)} />
        </div>
      </div>
    </header>
  );
}
