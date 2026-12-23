-- CreateTable
CREATE TABLE "MusicLike" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "musicId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MusicLike_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MusicLike_musicId_idx" ON "MusicLike"("musicId");

-- CreateIndex
CREATE INDEX "MusicLike_createdAt_idx" ON "MusicLike"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "MusicLike_userId_musicId_key" ON "MusicLike"("userId", "musicId");

-- AddForeignKey
ALTER TABLE "MusicLike" ADD CONSTRAINT "MusicLike_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MusicLike" ADD CONSTRAINT "MusicLike_musicId_fkey" FOREIGN KEY ("musicId") REFERENCES "Music"("id") ON DELETE CASCADE ON UPDATE CASCADE;
