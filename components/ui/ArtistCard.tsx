import Image from 'next/image';
import Link from 'next/link';

interface ArtistCardProps {
  artistName: string;
  artistSongStyle: string;
  profileLink: string;
  imageUrl: string;
}

const ArtistCard = ({ artistName, artistSongStyle, profileLink, imageUrl }: ArtistCardProps) => {
  return (
    <article className="relative w-full">
      <Link
        href={profileLink}
        aria-label={`View ${artistName}'s profile`}
        className="group relative isolate flex aspect-[3/4] w-full min-w-0 flex-col justify-end overflow-hidden rounded-xl bg-[#181711] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Image
          src={imageUrl}
          alt={`${artistName} — ${artistSongStyle}`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

        {/* Bottom content */}
        <div className="relative p-5 sm:p-6">
          <h2 className="font-['Playfair_Display'] text-xl font-bold leading-tight text-white sm:text-2xl">
            {artistName}
          </h2>

          <p className="mt-1 font-['Open_Sans'] text-sm font-medium text-accent sm:text-base">
            {artistSongStyle}
          </p>

          <span className="mt-4 inline-flex min-h-[32px] items-center font-['Open_Sans'] text-xs font-bold uppercase tracking-wide text-white transition-opacity group-hover:opacity-70 sm:text-sm">
            View Profile
          </span>
        </div>
      </Link>
    </article>
  );
};

export default ArtistCard;
