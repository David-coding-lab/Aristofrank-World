-- Sync columns and the Service table that were originally created with
-- `prisma db push`. The IF NOT EXISTS clauses make this safe for databases
-- that already have these objects while keeping fresh migration runs complete.

-- AlterTable
ALTER TABLE "Artist"
  ADD COLUMN IF NOT EXISTS "spotifyUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "appleMusicUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "boomplayUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "audiomackUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "youtubeMusicUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "soundcloudUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "deezerUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "tidalUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "isSpotlighted" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX IF NOT EXISTS "Artist_isSpotlighted_idx" ON "Artist"("isSpotlighted");

-- AlterTable
ALTER TABLE "Music"
  ADD COLUMN IF NOT EXISTS "spotifyUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "appleMusicUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "boomplayUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "audiomackUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "youtubeMusicUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "soundcloudUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "deezerUrl" TEXT,
  ADD COLUMN IF NOT EXISTS "tidalUrl" TEXT;

-- CreateTable
CREATE TABLE IF NOT EXISTS "Service" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "icon" TEXT,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "Service_slug_key" ON "Service"("slug");
