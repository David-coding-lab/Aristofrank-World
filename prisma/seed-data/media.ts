import type { MediaSeed } from './types';
import { unsplashImage } from './urls';

/**
 * Curated external reading list. Every sourceUrl was checked for a live 200
 * response, and the titles match the publisher pages.
 */
export const mediaEntries: MediaSeed[] = [
  {
    id: 'media-01',
    title:
      '‘Shake It to the Max (Fly)’ Is No. 1 U.S. Afrobeats Song of 2025, Tyla Repeats as Top Artist',
    thumbnailImage: unsplashImage('1652819674544-a284366b1d0d'),
    sourceUrl:
      'https://www.billboard.com/pro/tyla-shake-it-to-the-max-fly-2025-year-end-afrobeats-charts/',
    category: 'News',
  },
  {
    id: 'media-02',
    title:
      'Tyla Now Has Twice as Many U.S. Afrobeats Songs No. 1s as Any Other Artist on the Chart, Thanks to ‘Is It Love’',
    thumbnailImage: unsplashImage('1554200876-980213841c94'),
    sourceUrl:
      'https://www.billboard.com/music/chart-beat/tyla-is-it-love-number-1-us-afrobeats-songs-chart-a-pop-1236285498/',
    category: 'News',
  },
  {
    id: 'media-03',
    title:
      '‘Nobody knows what works. There’s a lot of panic’: can African pop get back to global success?',
    thumbnailImage: unsplashImage('1711473610014-0505db6f6702'),
    sourceUrl:
      'https://www.theguardian.com/music/2026/apr/22/african-pop-panic-global-success-afrobeats-rema-burna-boy',
    category: 'News',
  },
  {
    id: 'media-04',
    title: 'Musicians are deeply concerned about AI. So why are the major labels embracing it?',
    thumbnailImage: unsplashImage('1677442136019-21780ecad995'),
    sourceUrl:
      'https://www.theguardian.com/music/2025/dec/16/musicians-are-deeply-concerned-about-ai-so-why-are-the-major-labels-embracing-it',
    category: 'Opinion',
  },
  {
    id: 'media-05',
    title: 'Are Your Company’s Purpose Initiatives Working?',
    thumbnailImage: unsplashImage('1556761175-b413da4baf72'),
    sourceUrl: 'https://hbr.org/2025/02/are-your-companys-purpose-initiatives-working',
    category: 'Opinion',
  },
  {
    id: 'media-06',
    title: 'What Does Your Corporate Brand Stand For?',
    thumbnailImage: unsplashImage('1557804506-669a67965ba0'),
    sourceUrl: 'https://hbr.org/2019/01/what-does-your-corporate-brand-stand-for',
    category: 'Opinion',
  },
  {
    id: 'media-07',
    title: 'The 45 Best Afropop Songs of 2025',
    thumbnailImage: unsplashImage('1603126004251-d01882b9bfd3'),
    sourceUrl:
      'https://www.rollingstone.com/music/music-lists/best-afropop-songs-of-2025-1235487623/',
    category: 'Culture',
  },
  {
    id: 'media-08',
    title: 'Our Favorite Afropop Moments of 2025 So Far',
    thumbnailImage: unsplashImage('1601506521937-0121a7fc2a6b'),
    sourceUrl:
      'https://www.rollingstone.com/music/music-features/made-in-africa-best-moments-of-2025-so-far-1235375905/',
    category: 'Culture',
  },
  {
    id: 'media-09',
    title: '2025 Staff Favorite Picks: African Music, Culture & Literature That Moved Us',
    thumbnailImage: unsplashImage('1632860425102-996bc3c4a1f4'),
    sourceUrl:
      'https://www.okayafrica.com/2025-staff-favorite-picks-african-music-culture-literature-that-moved-us/1419706',
    category: 'Culture',
  },
];
