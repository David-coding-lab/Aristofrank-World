import Image from 'next/image';

interface ProfileBannerProps {
  artistName: string;
  artistDescription: string;
  artistImage: string;
  artistSongStyle: string;
}

function ProfileBanner({
  artistName,
  artistDescription,
  artistImage,
  artistSongStyle,
}: ProfileBannerProps) {
  return (
    <div className="flex w-full flex-col items-center gap-8 rounded-2xl bg-[#201F18] p-6 font-['Open_Sans'] sm:p-8 md:flex-row md:gap-14">
      <div className="relative aspect-[1.23/1] w-full shrink-0 overflow-hidden rounded-2xl bg-[#181711] md:w-[45%]">
        <Image
          src={artistImage}
          alt={`${artistName} — ${artistSongStyle}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover"
        />
      </div>

      <div className="flex w-full flex-1 flex-col md:w-auto">
        <p className="text-lg font-semibold text-accent sm:text-xl md:text-lg">{artistSongStyle}</p>

        <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">{artistName}</h1>

        <p className="mt-5 max-w-xl text-sm font-semibold leading-relaxed text-neutral-400 sm:mt-6 sm:text-base">
          {artistDescription}
        </p>
      </div>
    </div>
  );
}

export default ProfileBanner;
