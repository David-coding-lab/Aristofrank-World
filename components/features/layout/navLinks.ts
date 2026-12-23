export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Artist', href: '/artist' },
  { label: 'Services', href: '/services' },
  { label: 'Media', href: '/media' },
  { label: 'Events', href: '/events' },
  { label: 'About Us', href: '/about-us' },
];

export const MOBILE_MENU_LINKS: NavLink[] = [
  ...NAV_LINKS,
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const SERVICE_LINKS: NavLink[] = [
  { label: 'All Services', href: '/services' },
  { label: 'Creative Design', href: '/creative-design' },
  { label: 'Promotions', href: '/promotions' },
  { label: 'Video Production', href: '/video-production' },
  { label: 'Music Production', href: '/music-production' },
];

/** Service sub-routes shown as nested items under the Services mobile group. */
export const SERVICE_SUB_LINKS: NavLink[] = SERVICE_LINKS.filter(
  (service) => service.href !== '/services'
);

export function isServicesRoute(pathname: string): boolean {
  return SERVICE_LINKS.some(
    (service) => pathname === service.href || pathname.startsWith(`${service.href}/`)
  );
}
