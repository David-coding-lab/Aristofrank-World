import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { seedData, validateSeedData } from './seed-data';

/** Loads .env.local (preferred) then .env without overriding real process env vars. */
function loadLocalEnvFiles(): void {
  for (const file of ['.env.local', '.env']) {
    const path = resolve(process.cwd(), file);
    if (existsSync(path)) {
      process.loadEnvFile(path);
    }
  }
}

loadLocalEnvFiles();

const connectionString = process.env.DIRECT_URL?.trim();
if (!connectionString) {
  console.error(
    'DIRECT_URL is missing. Add the admin/migration connection string to .env.local before running `pnpm seed`.'
  );
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

/** Ids created by the original placeholder seed; removed so stale demo rows never linger. */
const legacyPlaceholderIds = {
  testimonial: ['testimonial-001', 'testimonial-002', 'testimonial-003'],
  artist: ['artist-001', 'artist-002', 'artist-003'],
  music: ['music-001', 'music-002', 'music-003'],
  video: ['video-001', 'video-002', 'video-003'],
  media: ['media-001', 'media-002', 'media-003'],
  event: ['event-001', 'event-002', 'event-003'],
};

async function seedContent(): Promise<void> {
  validateSeedData(seedData);

  await prisma.$transaction(
    async (tx) => {
      await tx.testimonial.deleteMany({ where: { id: { in: legacyPlaceholderIds.testimonial } } });
      await tx.artist.deleteMany({ where: { id: { in: legacyPlaceholderIds.artist } } });
      await tx.music.deleteMany({ where: { id: { in: legacyPlaceholderIds.music } } });
      await tx.video.deleteMany({ where: { id: { in: legacyPlaceholderIds.video } } });
      await tx.media.deleteMany({ where: { id: { in: legacyPlaceholderIds.media } } });
      await tx.event.deleteMany({ where: { id: { in: legacyPlaceholderIds.event } } });

      for (const [index, artist] of seedData.artists.entries()) {
        const { id, ...fields } = artist;
        await tx.artist.upsert({
          where: { profileUrl: artist.profileUrl },
          update: fields,
          create: {
            id,
            ...fields,
            // Staggered timestamps keep featured-artist ordering deterministic.
            createdAt: new Date(Date.UTC(2026, 11, 1, 9, index, 0)),
          },
        });
      }

      for (const track of seedData.music) {
        const { id, ...fields } = track;
        await tx.music.upsert({
          where: { id },
          update: fields,
          create: { id, ...fields },
        });
      }

      for (const testimonial of seedData.testimonials) {
        const { id, ...fields } = testimonial;
        await tx.testimonial.upsert({
          where: { id },
          update: fields,
          create: { id, ...fields },
        });
      }

      for (const event of seedData.events) {
        const { id, ...fields } = event;
        await tx.event.upsert({
          where: { id },
          update: fields,
          create: { id, ...fields },
        });
      }

      for (const entry of seedData.media) {
        const { id, ...fields } = entry;
        await tx.media.upsert({
          where: { id },
          update: fields,
          create: { id, ...fields },
        });
      }

      for (const video of seedData.videos) {
        const { id, ...fields } = video;
        await tx.video.upsert({
          where: { id },
          update: fields,
          create: { id, ...fields },
        });
      }

      for (const service of seedData.services) {
        const { id, ...fields } = service;
        await tx.service.upsert({
          where: { id },
          update: fields,
          create: { id, ...fields },
        });
      }
    },
    { maxWait: 15_000, timeout: 60_000 }
  );
}

async function main(): Promise<void> {
  console.info('Seeding Aristofrank World demo content...');
  await seedContent();
  console.info(
    `Seeded ${seedData.artists.length} artists, ${seedData.music.length} music tracks, ` +
      `${seedData.testimonials.length} testimonials, ${seedData.events.length} events, ` +
      `${seedData.media.length} media entries, ${seedData.videos.length} videos, and ` +
      `${seedData.services.length} services.`
  );
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
