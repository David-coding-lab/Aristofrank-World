import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/features/layout/SiteHeader';
import { SiteFooter } from '@/components/features/layout/SiteFooter';
import Card from '@/components/features/video-production/Card';
import VideoShowcase from '@/components/features/video-production/VideoShowcase';
import { getVideos } from '@/lib/content/videos';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Video Production',
  description:
    "Explore Aristofrank World's video production showcase: cinematic music films, artist sessions, and brand storytelling in motion.",
  path: '/video-production',
});

export const revalidate = 300;

const SERVICES = [
  {
    icon: '/ideabulb.png',
    title: 'Concept Development',
    description:
      "We brainstorm and develop a powerful core idea that aligns with your brand's vision.",
  },
  {
    icon: '/Graph-Report.png',
    title: 'Scriptwriting',
    description: 'Crafting compelling narratives and bringing your story to life on screen.',
  },
  {
    icon: '/filming-icon.png',
    title: 'Filming & Direction',
    description:
      'From shoot to final cut, we handle every detail to deliver polished, high-quality content.',
  },
  {
    icon: '/Scissors.png',
    title: 'Editing & Post-Production',
    description:
      'Assembling footage, color grading, and sound mixing to create a polished final product.',
  },
  {
    icon: '/Sparkling.png',
    title: 'Motion Graphics & VFX',
    description:
      'Adding stunning visual effects and animations to elevate the cinematic quality of your video.',
  },
];

async function VideoProduction() {
  const videos = await getVideos();
  const showcaseVideos = videos.map((video) => ({
    title: video.title,
    thumbnailUrl: video.thumbnailImage,
    videoUrl: video.videoUrl,
  }));

  return (
    <div className="h-fit w-full bg-primary">
      <SiteHeader />

      <main>
        <section
          className="
            relative flex w-full items-center justify-center
            overflow-hidden bg-[#171611] bg-cover bg-center
            bg-no-repeat px-5 py-20 text-center
            sm:min-h-105 sm:py-24
            lg:min-h-180.75 lg:py-28
          "
          style={{
            backgroundImage: "url('/video-prod-bg.png')",
          }}
        >
          {/* Background overlay */}
          <div className="absolute inset-0 bg-black/20" aria-hidden="true" />

          {/* Hero content */}
          <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
            <h1
              className="
                max-w-3xl font-['Open_Sans',sans-serif]
                text-3xl font-bold leading-tight text-white
                sm:text-4xl
                md:text-5xl
                lg:text-[60px] lg:leading-[1.35]
              "
            >
              Crafting Cinematic Legends
            </h1>

            <p
              className="
                mt-3 max-w-4xl font-['Open_Sans',sans-serif]
                text-base font-semibold leading-relaxed
                text-sand
                sm:mt-4 sm:text-lg
                md:text-xl
                lg:text-xl lg:leading-[1.4]
              "
            >
              We transform brands into visual masterpieces that captivate, inspire, and endure.
            </p>

            <Link
              href="/contact-us"
              className="
                mt-6 inline-flex w-full items-center justify-center
                rounded-md bg-accent px-5 py-3 text-center text-sm
                font-semibold text-[#171611]
                transition-colors hover:bg-white
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white
                sm:w-auto sm:px-6 sm:text-base
              "
            >
              Start Your Project
            </Link>
          </div>
        </section>

        <section
          className="mx-auto mt-24 w-full max-w-7xl px-4 text-center sm:mt-30 sm:px-6 lg:px-8"
          aria-labelledby="video-process-heading"
        >
          <h2
            id="video-process-heading"
            className="font-['Open_Sans',sans-serif] text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl lg:text-[30px] lg:leading-[1.35]"
          >
            Our Process from Concept to Creation
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <Card key={service.title} {...service} />
            ))}
          </div>
        </section>

        <section
          className="relative z-10 mx-auto mb-16 mt-20 flex w-full max-w-4xl flex-col items-center px-4 sm:px-6 lg:px-8"
          aria-labelledby="video-showcase-heading"
        >
          <h2
            id="video-showcase-heading"
            className="mb-8 max-w-3xl font-['Open_Sans',sans-serif] text-[28px] font-bold leading-tight text-white sm:text-[32px] md:text-4xl md:leading-[1.3] lg:text-[40px] lg:leading-[1.35]"
          >
            See Our Work in Action
          </h2>

          {showcaseVideos.length > 0 ? (
            <>
              <VideoShowcase videos={showcaseVideos} />
              <p className="mt-6 text-center font-['Open_Sans',sans-serif] text-xs leading-relaxed text-sand/70">
                Showcase footage courtesy of{' '}
                <a
                  href="https://mixkit.co/license/#videoFree"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-sand/40 underline-offset-2 transition hover:text-accent"
                >
                  Mixkit
                </a>{' '}
                under its free stock video license.
              </p>
            </>
          ) : (
            <p className="w-full rounded-2xl bg-[#201F18] px-6 py-8 text-center font-['Open_Sans',sans-serif] text-sm text-sand sm:text-base">
              No showcase videos have been published yet. Check back soon.
            </p>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

export default VideoProduction;
