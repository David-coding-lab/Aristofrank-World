import type { ServiceSeed } from './types';

/**
 * Mirrors the code-managed services page so the Service table is populated for
 * future CMS work. The public /services route still reads its static content.
 */
export const services: ServiceSeed[] = [
  {
    id: 'service-creative-design',
    name: 'Creative Design',
    slug: 'creative-design',
    icon: 'palette',
    description:
      'Our creative design services are the cornerstone of a legendary brand. We build visual identities that are not only beautiful but also strategically sound, ensuring every element tells your unique story.',
  },
  {
    id: 'service-promotions',
    name: 'Promotions',
    slug: 'promotions',
    icon: 'campaign',
    description:
      'We create and execute targeted promotional campaigns that capture attention, engage audiences, and drive measurable results for your brand.',
  },
  {
    id: 'service-video-production',
    name: 'Video Production',
    slug: 'video-production',
    icon: 'movie',
    description:
      'Our full-service video production team brings your stories to life with cinematic quality, managing the entire creative process to produce compelling visual narratives.',
  },
  {
    id: 'service-music-production',
    name: 'Music Production',
    slug: 'music-production',
    icon: 'music_note',
    description:
      "Crafting bespoke soundtracks and audio experiences that resonate with your audience and elevate your brand's auditory identity.",
  },
];
