import type { Metadata } from 'next';
import { SiteFooter } from '@/components/features/layout/SiteFooter';
import { SiteHeader } from '@/components/features/layout/SiteHeader';
import MediaGallery from '@/components/features/media/MediaGallery';
import HeroSection from '@/components/ui/HeroSection';
import { getMedia } from '@/lib/content/media';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Media',
  description:
    'Read curated news, opinion, and culture coverage on African music, artists, and the creative economy from Aristofrank World.',
  path: '/media',
});

export const revalidate = 300;

async function Media() {
  const entries = await getMedia();

  return (
    <div className="h-fit w-full bg-primary pb-10">
      <SiteHeader />

      <main>
        <HeroSection
          HeroText="The Aristofrank World Chronicle"
          HeroSubText="Explore our features, insights, and legendary stories we’ve held create. witness the impact of visionary branding."
        />

        <MediaGallery entries={entries} />
      </main>

      <SiteFooter />
    </div>
  );
}

export default Media;
