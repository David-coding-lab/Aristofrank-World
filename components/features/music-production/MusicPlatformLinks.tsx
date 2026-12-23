import type { StreamingLink } from '@/lib/content/streaming-links';
import { MusicPlatformIcon } from './MusicPlatformIcon';

interface MusicPlatformLinksProps {
  links: StreamingLink[];
  className?: string;
  /** Icon buttons that reveal the platform name on desktop hover/focus (featured card). */
  iconOnly?: boolean;
}

const LABELED_LINK_CLASS =
  "inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 font-['Open_Sans'] text-xs font-semibold text-sand transition hover:border-accent/70 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm";

const ICON_LINK_CLASS =
  "group/link inline-flex h-11 shrink-0 items-center rounded-full border border-white/10 bg-white/[0.04] px-[11px] font-['Open_Sans'] text-sand transition-[border-color,background-color,color] duration-200 hover:border-accent/70 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none";

const ICON_LABEL_WRAP_CLASS =
  'grid min-w-0 grid-cols-[0fr] overflow-hidden whitespace-nowrap text-left text-xs font-semibold opacity-0 transition-[grid-template-columns,opacity] duration-300 ease-out motion-reduce:transition-none lg:group-hover/link:grid-cols-[1fr] lg:group-hover/link:opacity-100 lg:group-focus-visible/link:grid-cols-[1fr] lg:group-focus-visible/link:opacity-100';

/**
 * External link buttons for an artist's or release's configured music apps.
 * Renders nothing when no platform URLs are stored in the database.
 */
export function MusicPlatformLinks({
  links,
  className = '',
  iconOnly = false,
}: MusicPlatformLinksProps) {
  if (links.length === 0) return null;

  return (
    <ul
      aria-label="Listen on music platforms"
      className={`flex flex-wrap items-center gap-2 ${iconOnly ? 'lg:flex-nowrap lg:gap-1.5 xl:gap-2' : ''} ${className}`}
    >
      {links.map((link) => (
        <li key={link.platform} className="shrink-0">
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Listen on ${link.label} (opens in a new tab)`}
            className={iconOnly ? ICON_LINK_CLASS : LABELED_LINK_CLASS}
          >
            <MusicPlatformIcon platform={link.platform} size={iconOnly ? 'md' : 'sm'} />
            {iconOnly ? (
              <span aria-hidden="true" className={ICON_LABEL_WRAP_CLASS}>
                <span className="min-w-0 overflow-hidden">
                  <span className="block pl-2">{link.label}</span>
                </span>
              </span>
            ) : (
              <span>{link.label}</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
