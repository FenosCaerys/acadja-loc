/*
  Warnings:

  - The values [COCODY,YOPOUGON,ABOBO,ADJAME,ATTECOUBE,TREICHVILLE,MARCORY,KOUMASSI,PORT_BOUET,BINGERVILLE,SONGON] on the enum `District` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `aboboMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `adjameMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `attecoubeMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `bingervilleMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `cocodyMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `koumassiMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `marcoryMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `portBouetMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `songonMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `treichvilleMultiplier` on the `TaxConfig` table. All the data in the column will be lost.
  - You are about to drop the column `yopougonMultiplier` on the `TaxConfig` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "District_new" AS ENUM ('LITTORAL', 'ATLANTIQUE', 'OUEME', 'MONO', 'COUFFO', 'ZOU', 'COLLINES', 'BORGOU', 'ALIBORI', 'ATACORA', 'DONGA', 'PLATEAU');
ALTER TABLE "Property" ALTER COLUMN "district" TYPE "District_new" USING ("district"::text::"District_new");
ALTER TABLE "Parcel" ALTER COLUMN "district" TYPE "District_new" USING ("district"::text::"District_new");
ALTER TYPE "District" RENAME TO "District_old";
ALTER TYPE "District_new" RENAME TO "District";
DROP TYPE "District_old";
COMMIT;

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "LegalStatus" ADD VALUE 'ARRETE_CONCESSION';
ALTER TYPE "LegalStatus" ADD VALUE 'PERMIS_HABITER';
ALTER TYPE "LegalStatus" ADD VALUE 'OCCUPATION_PRECAIRE';

-- AlterTable
ALTER TABLE "TaxConfig" DROP COLUMN "aboboMultiplier",
DROP COLUMN "adjameMultiplier",
DROP COLUMN "attecoubeMultiplier",
DROP COLUMN "bingervilleMultiplier",
DROP COLUMN "cocodyMultiplier",
DROP COLUMN "koumassiMultiplier",
DROP COLUMN "marcoryMultiplier",
DROP COLUMN "portBouetMultiplier",
DROP COLUMN "songonMultiplier",
DROP COLUMN "treichvilleMultiplier",
DROP COLUMN "yopougonMultiplier",
ADD COLUMN     "aliboriMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
ADD COLUMN     "arreteConcessionMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
ADD COLUMN     "atacoraMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
ADD COLUMN     "atlantiqueMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.8,
ADD COLUMN     "borgouMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.2,
ADD COLUMN     "collinesMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.1,
ADD COLUMN     "couffoMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.2,
ADD COLUMN     "dongaMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 0.9,
ADD COLUMN     "littoralMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 2.0,
ADD COLUMN     "monoMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.4,
ADD COLUMN     "occupationPrecaireMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 0.7,
ADD COLUMN     "ouemeMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.6,
ADD COLUMN     "permisHabiterMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 0.9,
ADD COLUMN     "zouMultiplier" DOUBLE PRECISION NOT NULL DEFAULT 1.3,
ALTER COLUMN "plateauMultiplier" SET DEFAULT 1.1,
ALTER COLUMN "titreFoncierMultiplier" SET DEFAULT 1.3,
ALTER COLUMN "certificatMultiplier" SET DEFAULT 1.2;
