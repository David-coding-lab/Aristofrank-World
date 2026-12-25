import type { EventSeed } from './types';
import { unsplashImage } from './urls';

/** Future-dated illustrative events so the paginated events page is fully populated. */
export const events: EventSeed[] = [
  {
    id: 'event-01',
    title: 'Aristofrank Sessions: Lagos After Dark',
    date: new Date('2027-01-16T17:00:00.000Z'),
    description:
      'An intimate headline show pairing Afrobeats and alté sets with a live band, new material, and surprise guest appearances from the Aristofrank roster.',
    location: 'Eko Hotel & Suites, Victoria Island, Lagos',
    category: 'MUSIC',
    ticketPrice: 15000,
    availableTickets: 240,
    coverImage: unsplashImage('1459749411175-04bf5292ceea', 1200),
  },
  {
    id: 'event-02',
    title: 'Amapiano Sunrise Rooftop',
    date: new Date('2027-02-13T16:00:00.000Z'),
    description:
      'Golden-hour DJ sets, live log-drum percussion, and skyline views as we bring the Amapiano Sunrise sound to a rooftop above Victoria Island.',
    location: 'The Wings Tower Rooftop, Victoria Island, Lagos',
    category: 'MUSIC',
    ticketPrice: 12000,
    availableTickets: 180,
    coverImage: unsplashImage('1514525253161-7a46d19cd819', 1200),
  },
  {
    id: 'event-03',
    title: 'The Sound Business Masterclass',
    date: new Date('2027-03-06T10:00:00.000Z'),
    description:
      'A practical day of workshops on artist branding, music rights, distribution, and monetisation with label executives, producers, and creative entrepreneurs.',
    location: 'Landmark Event Centre, Lagos',
    category: 'MASTERCLASS',
    ticketPrice: 25000,
    availableTickets: 90,
    coverImage: unsplashImage('1511578314322-379afb476865', 1200),
  },
  {
    id: 'event-04',
    title: 'Highlife & Soul Live',
    date: new Date('2027-04-10T17:00:00.000Z'),
    description:
      'A seated evening of highlife guitar, neo-soul vocals, and storytelling from Kofi Mensah, Nia Laurent, and a live ensemble.',
    location: 'International Conference Centre, Abuja',
    category: 'MUSIC',
    ticketPrice: 20000,
    availableTickets: 150,
    coverImage: unsplashImage('1522158637959-30385a09e0da', 1200),
  },
  {
    id: 'event-05',
    title: 'Afropop on the Waterfront',
    date: new Date('2027-05-08T16:00:00.000Z'),
    description:
      'An open-air afternoon of Afropop, dancehall, and food pop-ups beside the lagoon — bring your people and stay for the sunset set.',
    location: 'Muri Okunola Park, Victoria Island, Lagos',
    category: 'EXPERIENCE',
    ticketPrice: 10000,
    availableTickets: 320,
    coverImage: unsplashImage('1501386761578-eac5c94b800a', 1200),
  },
  {
    id: 'event-06',
    title: 'The Art of the Brand',
    date: new Date('2027-06-12T10:00:00.000Z'),
    description:
      'A half-day salon for founders and marketing leads on building brands with cultural staying power, followed by a curated networking lunch.',
    location: 'Transcorp Hilton, Abuja',
    category: 'MASTERCLASS',
    ticketPrice: 30000,
    availableTickets: 70,
    coverImage: unsplashImage('1519167758481-83f550bb49b3', 1200),
  },
  {
    id: 'event-07',
    title: 'Aristofrank Anniversary Gala',
    date: new Date('2027-07-17T18:00:00.000Z'),
    description:
      'Our flagship night of live performances, awards, and a look ahead at the next chapter of Aristofrank World. Black tie encouraged.',
    location: 'Eko Hotel & Suites, Grand Ballroom, Lagos',
    category: 'EXPERIENCE',
    ticketPrice: 50000,
    availableTickets: 120,
    coverImage: unsplashImage('1505236858219-8359eb29e329', 1200),
  },
];
