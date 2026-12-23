import Image from 'next/image';
import type { MediaSummary } from '@/lib/content/types';

interface MediaCardProps {
  entry: MediaSummary;
}

function getSourceLabel(sourceUrl: string): string {
  try {
    return new URL(sourceUrl).hostname.replace(/^www\./, '');
  } catch {
    return 'External article';
  }
}

/** Editorial coverage card linking out to the original publisher. */
function MediaCard({ entry }: MediaCardProps) {
  const source = getSourceLabel(entry.sourceUrl);

  return (
    <article className="h-full">
      <a
        href={entry.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#201F18] ring-1 ring-white/10 transition duration-300 hover:ring-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181711]">
          <Image
            src={entry.thumbnailImage}
            alt={`${entry.title} — ${entry.category} coverage`}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-[#181711]/90 px-3 py-1 font-body text-xs font-bold uppercase tracking-wide text-accent">
            {entry.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-sand">
            {source}
          </p>
          <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-white transition-colors group-hover:text-accent sm:text-2xl">
            {entry.title}
          </h2>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-body text-sm font-bold text-accent transition-colors group-hover:text-white">
            Read Article
            <span className="material-symbols-outlined !text-[18px]" aria-hidden="true">
              open_in_new
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </span>
        </div>
      </a>
    </article>
  );
}

export default MediaCard;
