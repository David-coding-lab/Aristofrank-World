import { artists } from './artists';
import { events } from './events';
import { mediaEntries } from './media';
import { musicTracks } from './music';
import { services } from './services';
import { testimonials } from './testimonials';
import type { SeedData } from './types';
import { videos } from './videos';

export const seedData: SeedData = {
  artists,
  music: musicTracks,
  testimonials,
  events,
  media: mediaEntries,
  videos,
  services,
};

export { validateSeedData } from './validate';
export type { SeedData } from './types';
