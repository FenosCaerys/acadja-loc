-- CreateEnum
CREATE TYPE "AkadjaType" AS ENUM ('GRAND_ACADJA', 'PETIT_ACADJA', 'MOYEN_ACADJA');

-- CreateTable
CREATE TABLE "AkadjaGeo" (
    "id" TEXT NOT NULL,
    "qgisId" INTEGER NOT NULL,
    "nom" TEXT NOT NULL,
    "type" "AkadjaType" NOT NULL,
    "departement" TEXT NOT NULL,
    "commune" TEXT NOT NULL,
    "village" TEXT NOT NULL,
    "geometry" JSONB NOT NULL,
    "centroid" JSONB,
    "superficie" DOUBLE PRECISION NOT NULL,
    "superficieHa" DOUBLE PRECISION NOT NULL,
    "proprietaire" TEXT,
    "agent" TEXT,
    "dateInstallation" TIMESTAMP(3),
    "autres" TEXT,
    "photos" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isPublic" BOOLEAN NOT NULL DEFAULT true,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "createdById" TEXT,
    "verifiedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AkadjaGeo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AkadjaGeo_qgisId_key" ON "AkadjaGeo"("qgisId");

-- CreateIndex
CREATE INDEX "AkadjaGeo_qgisId_idx" ON "AkadjaGeo"("qgisId");

-- CreateIndex
CREATE INDEX "AkadjaGeo_type_idx" ON "AkadjaGeo"("type");

-- CreateIndex
CREATE INDEX "AkadjaGeo_commune_idx" ON "AkadjaGeo"("commune");

-- CreateIndex
CREATE INDEX "AkadjaGeo_isActive_idx" ON "AkadjaGeo"("isActive");

-- CreateIndex
CREATE INDEX "AkadjaGeo_isPublic_idx" ON "AkadjaGeo"("isPublic");

-- CreateIndex
CREATE INDEX "AkadjaGeo_isVerified_idx" ON "AkadjaGeo"("isVerified");

-- AddForeignKey
ALTER TABLE "AkadjaGeo" ADD CONSTRAINT "AkadjaGeo_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AkadjaGeo" ADD CONSTRAINT "AkadjaGeo_verifiedById_fkey" FOREIGN KEY ("verifiedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
