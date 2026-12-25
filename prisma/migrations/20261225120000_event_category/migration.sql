-- CreateEnum
CREATE TYPE "EventCategory" AS ENUM ('MUSIC', 'MASTERCLASS', 'EXPERIENCE');

-- AlterTable
ALTER TABLE "Event" ADD COLUMN "category" "EventCategory" NOT NULL DEFAULT 'MUSIC';

-- CreateIndex
CREATE INDEX "Event_category_idx" ON "Event"("category");
