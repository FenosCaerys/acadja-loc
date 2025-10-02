/*
  Warnings:

  - You are about to drop the column `type` on the `Akadja` table. All the data in the column will be lost.
  - You are about to drop the column `zone` on the `Akadja` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Akadja_type_idx";

-- DropIndex
DROP INDEX "Akadja_zone_idx";

-- AlterTable
ALTER TABLE "Akadja" DROP COLUMN "type",
DROP COLUMN "zone";

-- DropEnum
DROP TYPE "AkadjaType";

-- DropEnum
DROP TYPE "LakeZone";
